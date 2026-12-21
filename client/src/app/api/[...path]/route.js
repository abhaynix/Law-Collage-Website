import { NextResponse } from 'next/server';

/**
 * Hop-by-hop headers that should not be forwarded by a proxy
 * according to RFC 7230 / RFC 2616.
 */
const HOP_BY_HOP_HEADERS = new Set([
  'connection',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
  'host',
  'content-length',
]);

// Throttle identical error logs to prevent flooding container logs (max once per 10s per error key)
const errorLogThrottle = new Map();
function throttledLogError(key, message, extra) {
  const now = Date.now();
  const last = errorLogThrottle.get(key) || 0;
  if (now - last > 10000) {
    errorLogThrottle.set(key, now);
    console.error(message, extra || '');
  }
}

/**
 * Determine internal backend URL:
 * 1. Explicit API_INTERNAL_URL environment variable
 * 2. In production (Docker container): http://server:5000 (service name in docker-compose)
 * 3. In development (local): http://localhost:5000
 */
function getBackendBaseUrl() {
  const envUrl = process.env.API_INTERNAL_URL;
  if (envUrl && envUrl.trim()) {
    return envUrl.trim().replace(/\/+$/, '');
  }
  return process.env.NODE_ENV === 'production'
    ? 'http://server:5000'
    : 'http://localhost:5000';
}

async function handleProxy(request, { params }) {
  const pathSegments = params?.path || [];
  const apiPath = Array.isArray(pathSegments) ? pathSegments.join('/') : pathSegments;
  const backendBase = getBackendBaseUrl();
  const search = request.nextUrl.search || '';
  const targetUrl = `${backendBase}/api/${apiPath}${search}`;

  // 1. Prevent infinite proxy loops
  try {
    const targetParsed = new URL(targetUrl);
    const reqHost = request.headers.get('host') || request.nextUrl.host;
    if (targetParsed.host === reqHost && targetParsed.pathname === request.nextUrl.pathname) {
      return NextResponse.json(
        {
          success: false,
          error: 'Loop Detected',
          message: 'Circular proxy loop detected. Target matches incoming request.',
          code: 'PROXY_LOOP_DETECTED',
        },
        { status: 508 }
      );
    }
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        error: 'Bad Request',
        message: 'Invalid target URL generated for API proxy.',
        code: 'INVALID_TARGET_URL',
      },
      { status: 400 }
    );
  }

  // 2. Prepare forward headers
  const forwardHeaders = new Headers();
  request.headers.forEach((value, key) => {
    if (!HOP_BY_HOP_HEADERS.has(key.toLowerCase())) {
      forwardHeaders.set(key, value);
    }
  });

  // Inject proxy tracing headers
  // Keep X-Forwarded-For exactly as Traefik set it (already copied above). Express uses `trust proxy: 1`
  // and reads the right-most entry, so appending a client-supplied entry here would let callers pick their
  // own rate-limit key. Only fall back to a local address when no upstream proxy supplied one.
  if (!request.headers.get('x-forwarded-for')) {
    forwardHeaders.set('x-forwarded-for', request.ip || '127.0.0.1');
  }
  forwardHeaders.set('x-forwarded-proto', request.nextUrl.protocol.replace(':', '') || 'https');
  forwardHeaders.set('x-forwarded-host', request.headers.get('host') || 'ssnlc.in');

  // 3. Prepare body for write methods
  let body = undefined;
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    try {
      const buffer = await request.arrayBuffer();
      if (buffer && buffer.byteLength > 0) {
        body = Buffer.from(buffer);
      }
    } catch (bodyErr) {
      return NextResponse.json(
        {
          success: false,
          error: 'Bad Request',
          message: 'Failed to read request body for proxying.',
          code: 'BODY_READ_ERROR',
        },
        { status: 400 }
      );
    }
  }

  // 4. Configure timeout (default 15 seconds)
  const timeoutMs = parseInt(process.env.API_TIMEOUT_MS || '15000', 10);
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const upstreamResponse = await fetch(targetUrl, {
      method: request.method,
      headers: forwardHeaders,
      body,
      signal: controller.signal,
      cache: 'no-store',
      redirect: 'manual',
    });

    clearTimeout(timeoutId);

    // 5. Prepare downstream response headers
    const downstreamHeaders = new Headers();
    upstreamResponse.headers.forEach((value, key) => {
      if (!HOP_BY_HOP_HEADERS.has(key.toLowerCase())) {
        downstreamHeaders.set(key, value);
      }
    });

    // Preserve multiple Set-Cookie headers correctly
    if (typeof upstreamResponse.headers.getSetCookie === 'function') {
      const cookies = upstreamResponse.headers.getSetCookie();
      if (cookies && cookies.length > 0) {
        downstreamHeaders.delete('set-cookie');
        cookies.forEach((cookie) => downstreamHeaders.append('set-cookie', cookie));
      }
    }

    const responseData = await upstreamResponse.arrayBuffer();
    return new NextResponse(responseData, {
      status: upstreamResponse.status,
      statusText: upstreamResponse.statusText,
      headers: downstreamHeaders,
    });
  } catch (error) {
    clearTimeout(timeoutId);

    let targetHostname = 'unknown';
    try {
      targetHostname = new URL(targetUrl).hostname;
    } catch {}

    // Check for request timeout
    if (error.name === 'AbortError' || error.code === 'ETIMEDOUT') {
      throttledLogError(
        'timeout',
        `[Next.js API Proxy] Gateway Timeout (${timeoutMs}ms) connecting to ${targetUrl}`
      );
      return NextResponse.json(
        {
          success: false,
          error: 'Gateway Timeout',
          message: `The upstream API service at '${targetHostname}' did not respond within ${timeoutMs}ms.`,
          code: 'GATEWAY_TIMEOUT',
        },
        { status: 504 }
      );
    }

    const causeCode = error.cause?.code || error.code;

    // Check for DNS resolution failure
    if (causeCode === 'ENOTFOUND') {
      throttledLogError(
        'dns',
        `[Next.js API Proxy] DNS Failure: cannot resolve upstream hostname '${targetHostname}' (${targetUrl}): ${error.message}`
      );
      return NextResponse.json(
        {
          success: false,
          error: 'Bad Gateway',
          message: `DNS resolution failed for upstream API hostname '${targetHostname}'.`,
          code: 'ENOTFOUND',
          targetHost: targetHostname,
        },
        { status: 502 }
      );
    }

    // Check for connection refused / host unreachable
    if (
      causeCode === 'ECONNREFUSED' ||
      causeCode === 'EHOSTUNREACH' ||
      causeCode === 'ENETUNREACH' ||
      causeCode === 'ECONNRESET'
    ) {
      throttledLogError(
        'conn',
        `[Next.js API Proxy] Backend unavailable: cannot connect to ${targetUrl} (${causeCode})`
      );
      return NextResponse.json(
        {
          success: false,
          error: 'Service Unavailable',
          message: 'The backend API service is currently unavailable. Please try again shortly.',
          code: causeCode,
        },
        { status: 503 }
      );
    }

    throttledLogError(
      'general',
      `[Next.js API Proxy] Upstream proxy error for ${targetUrl}:`,
      error.message
    );
    return NextResponse.json(
      {
        success: false,
        error: 'Bad Gateway',
        message: 'An error occurred while communicating with the upstream backend service.',
        code: 'UPSTREAM_ERROR',
        details: process.env.NODE_ENV !== 'production' ? error.message : undefined,
      },
      { status: 502 }
    );
  }
}

export const GET = handleProxy;
export const POST = handleProxy;
export const PUT = handleProxy;
export const DELETE = handleProxy;
export const PATCH = handleProxy;
export const HEAD = handleProxy;
export const OPTIONS = handleProxy;
