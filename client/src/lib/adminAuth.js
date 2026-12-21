const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

// Admin auth uses an HttpOnly session cookie set by the server, so the browser must send it with every call.
// The cookie is not readable from JavaScript; the session is checked by asking the server.

// Resolves to 'authenticated', 'unauthenticated' (401/403) or 'error' (network/server problem).
export async function checkAdminSession() {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/me`, {
      credentials: 'include',
      cache: 'no-store',
    });
    if (response.ok) return 'authenticated';
    if (response.status === 401 || response.status === 403) return 'unauthenticated';
    return 'error';
  } catch {
    return 'error';
  }
}

// Deletes the server-side session and clears the cookie. Returns true when the server confirmed the logout.
export async function logoutAdmin() {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/logout`, {
      method: 'POST',
      credentials: 'include',
    });
    return response.ok;
  } catch {
    return false;
  }
}
