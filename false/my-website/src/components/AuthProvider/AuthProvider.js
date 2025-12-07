import React, { createContext, useContext, useEffect, useState } from 'react';
import { useUser, useClerk } from '@clerk/clerk-react';

// Create Auth Context
const AuthContext = createContext();

// AuthProvider component that wraps the application
export const AuthProvider = ({ children }) => {
  const { user } = useUser();
  const { isLoaded, isSignedIn } = useUser();
  const clerk = useClerk();

  const [authState, setAuthState] = useState({
    user: null,
    isLoaded: false,
    isSignedIn: false
  });

  useEffect(() => {
    if (isLoaded) {
      setAuthState({
        user: user,
        isLoaded,
        isSignedIn
      });
    }
  }, [user, isLoaded, isSignedIn]);

  return (
    <AuthContext.Provider value={authState}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use the AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};