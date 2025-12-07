import React from 'react';
import { SignedIn, SignedOut, UserButton, SignInButton } from '@clerk/clerk-react';

// Custom navbar item component for authentication
export default function NavbarItemCustomNavbarAuth() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <SignedIn>
        {/* Rendered when user is signed in */}
        <UserButton 
          appearance={{
            elements: {
              avatarBox: {
                width: '2rem',
                height: '2rem',
              },
            }
          }}
        />
      </SignedIn>
      <SignedOut>
        {/* Rendered when user is signed out */}
        <SignInButton mode="modal">
          <button 
            style={{
              background: 'linear-gradient(to right, #667eea, #764ba2)',
              color: 'white',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '20px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 'bold',
            }}
          >
            Sign In
          </button>
        </SignInButton>
      </SignedOut>
    </div>
  );
}