import React, { useState, useEffect } from 'react';
import { usePersonalization } from './PersonalizationProvider';
import { createPortal } from 'react-dom';

const PersonalizationModal = () => {
  const { preferences, setPreferences, isModalOpen, setIsModalOpen } = usePersonalization();

  const [level, setLevel] = useState(preferences?.level || 'Beginner');

  useEffect(() => {
    if (preferences) {
      setLevel(preferences.level || 'Beginner');
    }
  }, [preferences]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setPreferences({
      level: level,
    });
    setIsModalOpen(false);
  };

  if (!isModalOpen) {
    return null;
  }

  // Render modal using createPortal to ensure it's on top of other content
  return createPortal(
    <div className="personalization-modal-overlay">
      <div className="personalization-modal-content">
        <h2 style={{
          fontSize: 'var(--text-2xl)',
          fontWeight: '700',
          color: 'var(--foreground)',
          marginBottom: 'var(--spacing-lg)',
          textAlign: 'center'
        }}>
          Personalize Your Content
        </h2>
        <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
          <div className="form-group">
            <label htmlFor="level" style={{
              display: 'block',
              marginBottom: 'var(--spacing-sm)',
              fontWeight: '600',
              color: 'var(--foreground)'
            }}>
              Select your expertise level:
            </label>
            <select
              id="level"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              style={{
                width: '100%',
                padding: 'var(--spacing-sm) var(--spacing-md)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)',
                fontSize: 'var(--text-base)',
                lineHeight: 'var(--line-height-relaxed)',
                transition: 'all 0.2s ease-in-out',
                backgroundColor: 'var(--background)',
                color: 'var(--foreground)',
              }}
            >
              <option value="Beginner">Beginner - Simplified explanations</option>
              <option value="Intermediate">Intermediate - Medium-level detail</option>
              <option value="Expert">Expert - Detailed/professional content</option>
            </select>
          </div>

          <button
            type="submit"
            className="button button--primary button--full-width"
            style={{ marginTop: 'var(--spacing-lg)' }}
          >
            Apply Personalization
          </button>
        </form>
      </div>
    </div>,
    document.body // Append to body
  );
};

export default PersonalizationModal;
