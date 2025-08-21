import { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import axios from 'axios';

type AuthState = {
  isAuthenticated: boolean;
  token: string | null;
  loading: boolean;
  error: string | null;
};

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    token: null,
    loading: false,
    error: null,
  });
  const history = useHistory();

  const login = async (username: string, password: string) => {
    setAuthState({ ...authState, loading: true });
    try {
      const response = await axios.post('/api/login', { username, password });
      setAuthState({
        isAuthenticated: true,
        token: response.data.token,
        loading: false,
        error: null,
      });
      localStorage.setItem('token', response.data.token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
      history.push('/');
    } catch (error) {
      setAuthState({ ...authState, loading: false, error: error.message });
    }
  };

  const logout = () => {
    setAuthState({
      isAuthenticated: false,
      token: null,
      loading: false,
      error: null,
    });
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
    history.push('/login');
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setAuthState({ ...authState, isAuthenticated: true, token });
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
  }, []);

  return { ...authState, login, logout };
};