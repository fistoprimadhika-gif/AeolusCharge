// Simple localStorage-based auth helpers for the AeolusCharge prototype.
// "aerocharge_users"   → array of registered user objects
// "aerocharge_session" → the currently logged-in user object (null when logged out)

const USERS_KEY = 'aerocharge_users';
const SESSION_KEY = 'aerocharge_session';

/** Register a new user. Returns { ok, error } */
export function registerUser({ name, email, password, vehicleType, vehicleName }) {
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');

  if (users.some((u) => u.email === email)) {
    return { ok: false, error: 'Email sudah terdaftar.' };
  }

  const avatar = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .substring(0, 2) || 'U';

  const newUser = { name, email, password, vehicleType, vehicleName, avatar };
  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  return { ok: true };
}

/** Attempt to log in. Returns { ok, error, user } */
export function loginUser(email, password) {
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    return { ok: false, error: 'Email atau password salah.' };
  }

  // Set session (omit password from session data)
  const { password: _, ...sessionData } = user;
  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));

  return { ok: true, user: sessionData };
}

/** Get the currently logged-in user, or null */
export function getSession() {
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/** Clear the active session (logout) */
export function logout() {
  localStorage.removeItem(SESSION_KEY);
}
