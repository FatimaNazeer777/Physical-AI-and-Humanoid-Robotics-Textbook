import React from 'react';
import { SignIn } from '@clerk/clerk-react';
import Layout from '@theme/Layout';
import { RequireUnauth } from '../components/AuthProvider/ProtectedRoute';

export default function SignInPage() {
  return (
    <Layout title="Sign In" description="Sign in to your account">
      <div 
        style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          minHeight: '70vh',
          padding: '20px'
        }}
      >
        <RequireUnauth>
          <div style={{ width: '100%', maxWidth: '400px' }}>
            <SignIn
              afterSignInUrl="/engineering-humanoid-robotics/"
              appearance={{
                elements: {
                  card: {
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                    borderRadius: '8px',
                  },
                  headerTitle: {
                    fontSize: '24px',
                    fontWeight: 'bold',
                  },
                  headerSubtitle: {
                    fontSize: '14px',
                  },
                  socialButtonsBlockButton: {
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb',
                  },
                  formButtonPrimary: {
                    background: 'linear-gradient(to right, #667eea, #764ba2)',
                    color: 'white',
                    padding: '12px',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontWeight: 'bold',
                  },
                  footerActionText: {
                    fontSize: '14px',
                  },
                  footerActionLink: {
                    color: '#667eea',
                    fontWeight: 'bold',
                  }
                }
              }}
            />
          </div>
        </RequireUnauth>
      </div>
    </Layout>
  );
}