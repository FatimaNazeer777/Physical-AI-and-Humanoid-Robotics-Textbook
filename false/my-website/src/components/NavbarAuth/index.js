import React from 'react';
import { SignedIn, SignedOut, UserButton, SignInButton, useClerk } from '@clerk/clerk-react';

// Component to manage auth state and display appropriate button/profile in navbar
export default function NavbarAuth() {
  const { signOut } = useClerk();

  const handleSignOut = () => {
    signOut({
      redirectUrl: '/', // Redirect to home page after sign out
    });
  };

  return (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: '12px',
      position: 'relative',
      zIndex: 1000
    }}>
      <SignedIn>
        {/* Rendered when user is signed in */}
        <UserButton
          appearance={{
            elements: {
              avatarBox: {
                width: '2.5rem',
                height: '2.5rem',
                border: '3px solid rgb(220 38 38)',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgb(220 38 38 / 0.3)',
                transition: 'all 0.3s ease',
              },
            }
          }}
          afterSignOutUrl="/"
          signOutForceRedirectUrl="/"
          signOutRedirectUrl="/"
        />
      </SignedIn>
      <SignedOut>
        {/* Rendered when user is signed out */}
        <SignInButton mode="modal">
          <button
            style={{
              background: 'linear-gradient(135deg, rgb(220 38 38), rgb(251 146 60))',
              color: 'white',
              border: 'none',
              padding: '0.75rem 1.5rem',
              borderRadius: '12px',
              cursor: 'pointer',
              fontSize: 'var(--text-sm)',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
              boxShadow: '0 6px 20px rgb(220 38 38 / 0.3)',
              position: 'relative',
              overflow: 'hidden',
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-3px) scale(1.05)';
              e.target.style.boxShadow = '0 10px 30px rgb(220 38 38 / 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0) scale(1)';
              e.target.style.boxShadow = '0 6px 20px rgb(220 38 38 / 0.3)';
            }}
          >
            Sign In
          </button>
        </SignInButton>
      </SignedOut>
    </div>
  );
}