import React from 'react';
import Layout from '@theme/Layout';
import Chatbot from '../components/Chatbot';

export default function ChatbotPage() {
  return (
    <Layout title="AI Assistant" description="Chat with the Humanoid Robotics AI Assistant">
      <div style={{
        minHeight: 'calc(100vh - 200px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '3rem 1.5rem',
        background: 'var(--background)'
      }}>
        <Chatbot />
      </div>
    </Layout>
  );
}
