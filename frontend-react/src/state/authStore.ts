type User = { id: number; email: string; role: string; tenantId: string };
type AuthState = { token: string | null; user: User | null };
const KEY = "neondesk_auth";

function read(): AuthState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { token: null, user: null };
    return JSON.parse(raw);
  } catch {
    return { token: null, user: null };
  }
}

function writeState(s: AuthState) {
  localStorage.setItem(KEY, JSON.stringify(s));
}

export function getToken() { return read().token; }
export function getUser() { return read().user; }
export function isAuthed() { return !!read().token; }
export function login(token: string, user: User) { writeState({ token, user }); }
export function logout() { writeState({ token: null, user: null }); }
