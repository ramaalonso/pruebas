// Firebase Authentication over REST (email + password), no SDK needed.
// The web API key is public by design: what protects the data are the
// Realtime Database rules, which only allow the signed-in owner.
const FIREBASE_WEB_API_KEY = 'AIzaSyB_FFiHVL2rwnvhcZ-LBE3H4OpucEUTgOo';
const REFRESH_KEY = 'yerbazo_panel_refresh_token';

let idToken: string | null = null;
let idTokenExpiresAt = 0;

export async function signIn(email: string, password: string): Promise<void> {
  const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${FIREBASE_WEB_API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, returnSecureToken: true })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message || 'ERROR');
  idToken = data.idToken;
  idTokenExpiresAt = Date.now() + (parseInt(data.expiresIn, 10) || 3600) * 1000;
  localStorage.setItem(REFRESH_KEY, data.refreshToken);
}

/** Valid ID token (refreshed when close to expiring), or null if not signed in. */
export async function getIdToken(): Promise<string | null> {
  if (idToken && Date.now() < idTokenExpiresAt - 60000) return idToken;
  const refreshToken = localStorage.getItem(REFRESH_KEY);
  if (!refreshToken) return null;
  try {
    const res = await fetch(`https://securetoken.googleapis.com/v1/token?key=${FIREBASE_WEB_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(refreshToken)}`
    });
    const data = await res.json();
    if (!res.ok || !data.id_token) {
      // Only forget the session if Firebase rejected it (not on a network error)
      if (res.status === 400) localStorage.removeItem(REFRESH_KEY);
      return null;
    }
    idToken = data.id_token;
    idTokenExpiresAt = Date.now() + (parseInt(data.expires_in, 10) || 3600) * 1000;
    if (data.refresh_token) localStorage.setItem(REFRESH_KEY, data.refresh_token);
    return idToken;
  } catch {
    return null;
  }
}

export function hasStoredSession(): boolean {
  return Boolean(localStorage.getItem(REFRESH_KEY));
}

export function signOut(): void {
  localStorage.removeItem(REFRESH_KEY);
  idToken = null;
  idTokenExpiresAt = 0;
}

/** Appends ?auth=<token> (or &auth=) to a Realtime Database REST URL when signed in. */
export async function withAuth(url: string): Promise<string> {
  const token = await getIdToken();
  if (!token) return url;
  return `${url}${url.includes('?') ? '&' : '?'}auth=${encodeURIComponent(token)}`;
}

export function describeLoginError(code: string): string {
  if (/INVALID_LOGIN_CREDENTIALS|INVALID_PASSWORD|EMAIL_NOT_FOUND|INVALID_EMAIL/.test(code)) return 'Email o contraseña incorrectos.';
  if (/TOO_MANY_ATTEMPTS/.test(code)) return 'Demasiados intentos. Esperá unos minutos y probá de nuevo.';
  if (/USER_DISABLED/.test(code)) return 'Este usuario está deshabilitado en Firebase.';
  return 'No se pudo iniciar sesión. Revisá tu conexión e intentá de nuevo.';
}
