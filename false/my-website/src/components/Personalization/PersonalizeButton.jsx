import React from 'react';
import { usePersonalization } from './PersonalizationProvider';
import { createPortal } from 'react-dom';

const PersonalizeButton = () => {
  const { setIsModalOpen } = usePersonalization();

  const buttonStyle = {
    background: 'linear-gradient(to right, #667eea, #764ba2, #f093fb)',
    color: 'white',
    padding: '0.625rem 1.25rem', // 10px 20px in rem units
    borderRadius: 'var(--radius-full)', // 25px is about the same as --radius-full
    border: 'none',
    cursor: 'pointer',
    fontSize: 'var(--text-base)', // 16px
    fontWeight: '600',
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    transition: 'all 0.2s ease-in-out',
    boxShadow: 'var(--shadow-sm)',
    marginLeft: '0.625rem', // 10px in rem units
  };

  const onMouseOver = (e) => {
    e.currentTarget.style.transform = 'translateY(-2px)';
    e.currentTarget.style.boxShadow = 'var(--shadow-md)';
  };
  const onMouseOut = (e) => {
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
  };

  return (
    <button
      onClick={() => setIsModalOpen(true)}
      style={buttonStyle}
      onMouseOver={onMouseOver}
      onMouseOut={onMouseOut}
      className="button--gradient"
    >
      Personalize Content
    </button>
  );
};

export default PersonalizeButton;
