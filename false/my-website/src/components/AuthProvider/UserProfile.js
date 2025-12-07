import React from 'react';
import { useAuth } from './AuthProvider';

// Simple component to display user information
export const UserProfile = () => {
  const { user, isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return <div>Loading user profile...</div>;
  }

  if (!isSignedIn) {
    return <div>Please sign in to view your profile</div>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>User Profile</h2>
      <div>
        <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
        <p><strong>Email:</strong> {user.primaryEmailAddress?.emailAddress}</p>
        <p><strong>ID:</strong> {user.id}</p>
        <p><strong>Username:</strong> {user.username}</p>
      </div>
    </div>
  );
};