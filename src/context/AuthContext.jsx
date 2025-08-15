import { createContext, useContext, useState, useCallback } from 'react';

// HARDCODED 
const AuthContext = createContext(null);

const DEMO_USERNAME = 'author';
// For demonstration only.
const DEMO_PASSWORD = 'klc';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // { username }
  const [error, setError] = useState(null);

  const login = useCallback((username, password) => {
    if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
      setUser({ username });
      setError(null);
      return true;
    }
    setError('Invalid credentials');
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const value = { user, isAuthenticated: !!user, login, logout, error };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
