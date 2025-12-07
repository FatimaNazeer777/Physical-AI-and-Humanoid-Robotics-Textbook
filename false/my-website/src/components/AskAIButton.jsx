import React, { useState, useEffect } from 'react';

// Ask AI Button Component
const AskAIButton = ({ selectedText, onAskAI, isVisible, buttonPosition }) => {
  if (!isVisible || !selectedText) {
    return null;
  }

  return (
    <div
      style={{
        position: 'fixed',
        left: buttonPosition.x,
        top: buttonPosition.y,
        zIndex: 1000,
        background: 'linear-gradient(to right, #667eea, #764ba2)',
        color: 'white',
        border: 'none',
        borderRadius: 'var(--radius-full)',
        padding: '0.5rem 1rem', // 8px 16px in rem units
        fontSize: 'var(--text-sm)',
        fontWeight: '600',
        cursor: 'pointer',
        boxShadow: 'var(--shadow-lg)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.375rem', // 6px in rem units
        transform: 'translate(-50%, -100%)', // Position above the selection
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      }}
      onClick={() => onAskAI(selectedText)}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translate(-50%, -100%) scale(1.05)';
        e.currentTarget.style.boxShadow = 'var(--shadow-xl)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translate(-50%, -100%)';
        e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
      }}
    >
      <span style={{ fontSize: '1rem' }}>🤖</span>
      Ask AI
    </div>
  );
};

export default AskAIButton;