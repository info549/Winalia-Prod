/**
 * CSRF-protected fetch wrapper
 * Automatically includes CSRF token in state-changing requests
 */
export async function csrfFetch(
  url: string,
  options: RequestInit = {},
  csrfToken: string | null
): Promise<Response> {
  const method = options.method || 'GET';
  const requiresCSRF = ['POST', 'PUT', 'DELETE', 'PATCH'].includes(method.toUpperCase());

  if (requiresCSRF && csrfToken) {
    options.headers = {
      ...options.headers,
      'x-csrf-token': csrfToken,
    };
  }

  return fetch(url, options);
}