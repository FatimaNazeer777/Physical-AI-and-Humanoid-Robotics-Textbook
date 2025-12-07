import React from 'react';
import Layout from '@theme/Layout';
import { UserProfile } from '../components/AuthProvider/UserProfile';
import { RequireAuth } from '../components/AuthProvider/ProtectedRoute';

export default function ProfilePage() {
  return (
    <Layout title="User Profile" description="View and manage your user profile">
      <div style={{ padding: '20px 0' }}>
        <div className="container">
          <RequireAuth>
            <UserProfile />
          </RequireAuth>
        </div>
      </div>
    </Layout>
  );
}