import { SERVER_URL } from './socket';
import { getAuthToken } from './session';

export function authFetch(path, options = {}) {
  const token = getAuthToken();
  const headers = new Headers(options.headers || {});

  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  return fetch(`${SERVER_URL}${path}`, {
    ...options,
    headers,
  });
}
