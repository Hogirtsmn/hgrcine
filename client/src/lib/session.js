const CLIENT_ID_KEY = 'hgrcine_client_id';
const SESSION_KEY = 'hgrcine_active_session';
const AUTH_SESSION_KEY = 'hgrcine_auth_session';

function createRandomId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `hgr_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

// sessionStorage kullanımı sayesinde aynı tarayıcıda farklı sekmelerle
// birden fazla kullanıcı test edilebilir ve sayfa yenilendiğinde (F5) oturum korunur.
export function getOrCreateClientId() {
  let id = sessionStorage.getItem(CLIENT_ID_KEY);
  if (!id) {
    id = createRandomId();
    sessionStorage.setItem(CLIENT_ID_KEY, id);
  }
  return id;
}

export function saveActiveSession({ roomCode, username }) {
  sessionStorage.setItem(
    SESSION_KEY,
    JSON.stringify({
      roomCode,
      username,
    })
  );
}

export function loadActiveSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.roomCode) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearActiveSession() {
  sessionStorage.removeItem(SESSION_KEY);
}

export function saveAuthSession({ member, token }) {
  if (!member || !token) {
    sessionStorage.removeItem(AUTH_SESSION_KEY);
    return;
  }
  sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify({ member, token }));
}

export function loadAuthSession() {
  try {
    const raw = sessionStorage.getItem(AUTH_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.member?.id || !parsed?.token) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function getAuthToken() {
  return loadAuthSession()?.token || null;
}

export function clearAuthSession() {
  sessionStorage.removeItem(AUTH_SESSION_KEY);
  sessionStorage.removeItem('cinematch_auth_session');
  sessionStorage.removeItem('cinematch_auth_member');
}
