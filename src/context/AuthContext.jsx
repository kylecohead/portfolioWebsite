import { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

// Demo users - should be a database if we had a backend
const DEMO_USERS = {
  'author': { username: 'author', password: 'klc', displayName: 'Kyle Cohead' },
  'user1': { username: 'user1', password: 'pass1', displayName: 'Demo User 1' },
  'user2': { username: 'user2', password: 'pass2', displayName: 'Demo User 2' }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // { username, displayName }
  const [error, setError] = useState(null);

  const login = useCallback((username, password) => {
    const foundUser = DEMO_USERS[username];
    if (foundUser && foundUser.password === password) {
      setUser({ 
        username: foundUser.username, 
        displayName: foundUser.displayName 
      });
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
