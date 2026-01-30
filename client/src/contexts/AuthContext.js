import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    
    if (token && storedUser) {
      try {
        // Parse the stored user data
        const userData = JSON.parse(storedUser);
        
        // Validate token format (should be JWT with 3 parts)
        const tokenParts = token.split('.');
        if (tokenParts.length === 3) {
          // Try to decode token payload to verify it's valid
          const payload = JSON.parse(atob(tokenParts[1]));
          
          // Check if token is expired
          const now = Math.floor(Date.now() / 1000);
          if (payload.exp && payload.exp > now) {
            // Token is valid, use stored user data
            setUser({
              ...userData,
              token
            });
          } else {
            // Token expired
            console.warn('Token expired');
            localStorage.removeItem('token');
            localStorage.removeItem('user');
          }
        } else {
          throw new Error('Invalid token format');
        }
      } catch (error) {
        console.error('Invalid token or user data:', error.message);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  const login = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
