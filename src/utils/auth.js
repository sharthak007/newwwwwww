const USERS_KEY = 'interact_users_v1';
const SESSION_KEY = 'interact_session_v1';

function safeJsonParse(value, fallback) {
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

export function loadUsers() {
  return safeJsonParse(localStorage.getItem(USERS_KEY) ?? '[]', []);
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function loadSession() {
  return safeJsonParse(localStorage.getItem(SESSION_KEY) ?? 'null', null);
}

export function saveSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

export function signUp({ name, email, password }) {
  const users = loadUsers();
  const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    return { ok: false, error: 'Account already exists for this email.' };
  }
  const user = {
    id: String(Date.now()),
    name: name.trim() || 'User',
    email: email.trim(),
    // Demo only: don’t store plain passwords in real apps.
    password
  };
  const next = [user, ...users];
  saveUsers(next);
  const session = { userId: user.id };
  saveSession(session);
  return { ok: true, user };
}

export function logIn({ email, password }) {
  const users = loadUsers();
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user || user.password !== password) {
    return { ok: false, error: 'Invalid email or password.' };
  }
  saveSession({ userId: user.id });
  return { ok: true, user };
}

export function getCurrentUser() {
  const session = loadSession();
  if (!session?.userId) return null;
  const users = loadUsers();
  return users.find((u) => u.id === session.userId) ?? null;
}

