import { createContext, useContext, useState, useEffect } from 'react';
import api from '../utils/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('dineease_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('dineease_token', data.token);
      localStorage.setItem('dineease_user', JSON.stringify(data));
      setUser(data);
      return { success: true, data };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Login failed' };
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setLoading(true);
    try {
      const { data } = await api.post('/auth/register', payload);
      localStorage.setItem('dineease_token', data.token);
      localStorage.setItem('dineease_user', JSON.stringify(data));
      setUser(data);
      return { success: true, data };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Registration failed' };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('dineease_token');
    localStorage.removeItem('dineease_user');
    setUser(null);
  };

  useEffect(() => {
    if (user) {
      api
        .get('/auth/profile')
        .then(({ data }) => {
          const updated = { ...user, loyaltyPoints: data.loyaltyPoints };
          setUser(updated);
          localStorage.setItem('dineease_user', JSON.stringify(updated));
        })
        .catch(() => {});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
