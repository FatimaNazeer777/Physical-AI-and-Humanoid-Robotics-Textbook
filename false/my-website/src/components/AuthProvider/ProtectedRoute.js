import React from 'react';
import { useAuth } from './AuthProvider';
import { Navigate } from '@docusaurus/router';

// Component to protect routes for authenticated users only
export const ProtectedRoute = ({ children, redirectTo = '/signin' }) => {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  if (!isSignedIn) {
    return <Navigate to={redirectTo} />;
  }

  return children;
};

// Component to show content only when user is signed in
export const RequireAuth = ({ children }) => {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  return isSignedIn ? children : null;
};

// Component to show content only when user is signed out
export const RequireUnauth = ({ children }) => {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  return !isSignedIn ? children : null;
};