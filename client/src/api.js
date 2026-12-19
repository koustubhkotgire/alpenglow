const BASE = import.meta.env.VITE_API_URL || '/api';

const ACTIVE_ROLE_KEY = 'activeAuthRole';
const roleTokenKey = (role) => `${role}Token`;

export const getToken = () => {
  const sessionRole = sessionStorage.getItem(ACTIVE_ROLE_KEY);
  if (sessionRole === 'signed-out') return null;
  const role = sessionRole || localStorage.getItem(ACTIVE_ROLE_KEY);
  if (role) return sessionStorage.getItem(roleTokenKey(role)) || localStorage.getItem(roleTokenKey(role));
  // Fall back to the old key so existing sessions can be migrated after /auth/me.
  return localStorage.getItem('token') || sessionStorage.getItem('token');
};

export function saveRoleToken(token, role, remember) {
  const key = roleTokenKey(role);
  localStorage.removeItem(key);
  sessionStorage.removeItem(key);
  (remember ? localStorage : sessionStorage).setItem(key, token);
  sessionStorage.setItem(ACTIVE_ROLE_KEY, role);
  if (remember) {
    localStorage.setItem(ACTIVE_ROLE_KEY, role);
  } else if (localStorage.getItem(ACTIVE_ROLE_KEY) === role) {
    const otherRole = role === 'owner' ? 'customer' : 'owner';
    if (localStorage.getItem(roleTokenKey(otherRole))) localStorage.setItem(ACTIVE_ROLE_KEY, otherRole);
    else localStorage.removeItem(ACTIVE_ROLE_KEY);
  }
  localStorage.removeItem('token');
  sessionStorage.removeItem('token');
}

export function migrateLegacyToken(role) {
  if (sessionStorage.getItem(ACTIVE_ROLE_KEY)) return;
  const localToken = localStorage.getItem('token');
  const sessionToken = sessionStorage.getItem('token');
  const token = localToken || sessionToken;
  if (!token) return;
  const storage = localToken ? localStorage : sessionStorage;
  storage.setItem(roleTokenKey(role), token);
  localStorage.removeItem('token');
  sessionStorage.removeItem('token');
  sessionStorage.setItem(ACTIVE_ROLE_KEY, role);
  if (localToken) localStorage.setItem(ACTIVE_ROLE_KEY, role);
}

export function clearActiveToken() {
  const role = sessionStorage.getItem(ACTIVE_ROLE_KEY) || localStorage.getItem(ACTIVE_ROLE_KEY);
  if (role) {
    const key = roleTokenKey(role);
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
    if (localStorage.getItem(ACTIVE_ROLE_KEY) === role) {
      const otherRole = role === 'owner' ? 'customer' : 'owner';
      if (localStorage.getItem(roleTokenKey(otherRole))) {
        localStorage.setItem(ACTIVE_ROLE_KEY, otherRole);
      } else {
        localStorage.removeItem(ACTIVE_ROLE_KEY);
      }
    }
  } else {
    localStorage.removeItem('token');
    sessionStorage.removeItem('token');
    localStorage.removeItem(ACTIVE_ROLE_KEY);
  }
  sessionStorage.setItem(ACTIVE_ROLE_KEY, 'signed-out');
}

export async function api(path, { method = 'GET', body } = {}) {
  const token = getToken();
  let res;
  try {
    res = await fetch(BASE + path, {
      method,
      headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Cannot reach the server. Is the API running?');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Something went wrong');
  return data;
}

export const money = (n) => '₹' + Number(n).toLocaleString('en-IN');
