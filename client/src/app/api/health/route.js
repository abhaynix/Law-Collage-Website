import { NextResponse } from 'next/server';

function getBackendBaseUrl() {
  const envUrl = process.env.API_INTERNAL_URL;
  if (envUrl && envUrl.trim()) {
    return envUrl.trim().replace(/\/+$/, '');
  }
  return process.env.NODE_ENV === 'production'
    ? 'http://server:5000'
    : 'http://localhost:5000';
}

export async function GET() {
  const backendBase = getBackendBaseUrl();
  const backendHealthUrl = `${backendBase}/api/health`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(backendHealthUrl, {
      signal: controller.signal,
      cache: 'no-store',
    });
    clearTimeout(timeoutId);

    if (response.ok) {
      const backendData = await response.json();
      return NextResponse.json(
        {
          status: 'ok',
          gateway: 'nextjs-proxy',
          timestamp: new Date().toISOString(),
          frontend: {
            status: 'ok',
            uptime_seconds: Math.floor(process.uptime()),
            environment: process.env.NODE_ENV || 'development',
          },
          backend: backendData,
        },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        {
          status: 'degraded',
          gateway: 'nextjs-proxy',
          timestamp: new Date().toISOString(),
          frontend: {
            status: 'ok',
            uptime_seconds: Math.floor(process.uptime()),
            environment: process.env.NODE_ENV || 'development',
          },
          backend: {
            status: 'unhealthy',
            statusCode: response.status,
          },
        },
        { status: 503 }
      );
    }
  } catch (error) {
    clearTimeout(timeoutId);
    const causeCode = error.cause?.code || error.code || 'UNKNOWN';

    return NextResponse.json(
      {
        status: 'degraded',
        gateway: 'nextjs-proxy',
        timestamp: new Date().toISOString(),
        frontend: {
          status: 'ok',
          uptime_seconds: Math.floor(process.uptime()),
          environment: process.env.NODE_ENV || 'development',
        },
        backend: {
          status: 'unavailable',
          code: causeCode,
          error: error.message,
        },
      },
      { status: 503 }
    );
  }
}
