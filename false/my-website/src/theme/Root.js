import React from 'react';
import { ClerkProvider } from '@clerk/clerk-react';
import { PersonalizationProvider } from '../components/Personalization/PersonalizationProvider';
import PersonalizationModal from '../components/Personalization/PersonalizationModal';
import { AuthProvider } from '../components/AuthProvider/AuthProvider';

// Get your frontend API key from https://dashboard.clerk.com
// This uses a fallback key which should be replaced with your actual key in production
const clerkPubKey = 'pk_test_Z2l2aW5nLW1pbm5vdy04MS5jbGVyay5hY2NvdW50cy5kZXYk'; // Using the key from your .env file

// Default implementation, that you can customize
export default function Root({children}) {
  return (
    <ClerkProvider
      publishableKey={clerkPubKey}
      signInUrl="/signin"
      signUpUrl="/signup"
      afterSignOutUrl="/"
    >
      <AuthProvider>
        <PersonalizationProvider>
          {children}
          <PersonalizationModal />
        </PersonalizationProvider>
      </AuthProvider>
    </ClerkProvider>
  );
}
