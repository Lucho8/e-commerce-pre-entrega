import { createContext, useState } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Aca utilizo un estado para hacer como si un usuario siempre esta logeado.
  const [isAuthenticated, setIsAuthenticated] = useState(true); 

  return (
    <AuthContext.Provider value={{ isAuthenticated, setIsAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};