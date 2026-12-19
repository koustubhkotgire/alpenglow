import { createContext, useContext, useEffect, useState } from 'react';
import { api, clearActiveToken, getToken, migrateLegacyToken, saveRoleToken } from '../api';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!getToken());

  // Restore the session from a saved token on first load.
  useEffect(() => {
    if (!getToken()) return;
    api('/auth/me')
      .then((d) => {
        migrateLegacyToken(d.user.role === 'admin' ? 'owner' : 'customer');
        setUser(d.user);
      })
      .catch(() => clearActiveToken())
      .finally(() => setLoading(false));
  }, []);

  const saveSession = ({ token, user }, remember, role) => {
    saveRoleToken(token, role, remember);
    setUser(user);
  };

  const login = async (identifier, password, remember = true) =>
    saveSession(await api('/auth/login', { method: 'POST', body: { identifier, password } }), remember, 'customer');

  const loginOwner = async (identifier, password, remember = true) =>
    saveSession(await api('/auth/owner-login', { method: 'POST', body: { identifier, password } }), remember, 'owner');

  const register = async (details) =>
    saveSession(await api('/auth/register', { method: 'POST', body: details }), true, 'customer');

  const logout = () => {
    clearActiveToken();
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, loading, login, loginOwner, register, logout }}>{children}</AuthContext.Provider>;
}
