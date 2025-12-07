import React, { useState } from 'react';
import { useAuth } from '../../components/AuthProvider/AuthProvider';
import styles from './styles.module.css';

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();

  const handleSend = async () => {
    if (input.trim() === '') return;

    const userMessage = {
      text: input,
      sender: 'user',
      timestamp: new Date().toISOString()
    };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const requestBody = {
        question: input,
        userId: user?.id || 'anonymous'  // Include user ID if available
      };

      const response = await fetch('http://127.0.0.1:8000/api/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      const botMessage = {
        text: data.answer,
        sender: 'bot',
        sources: data.sources || [],
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, botMessage]);

    } catch (error) {
      const errorMessage = {
        text: `Error: ${error.message}`,
        sender: 'bot',
        isError: true,
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.chatbotContainer}>
      <div className={styles.chatbotHeader}>
        <div className={styles.headerContent}>
          <div className={styles.headerIcon}>
            <div className={styles.iconPulse}></div>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2.5"/>
              <path d="M16 10V16L22 20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
              <circle cx="16" cy="16" r="4" fill="currentColor" opacity="0.3"/>
            </svg>
          </div>
          <div className={styles.headerText}>
            <h2>
              <span className={styles.headerTitleMain}>AI Assistant</span>
              <span className={styles.headerSubtitle}>RAG-Powered</span>
            </h2>
            <p>Ask anything about humanoid robotics</p>
          </div>
        </div>
        {user && (
          <div className={styles.userBadge}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="7" r="3.5" stroke="currentColor" strokeWidth="2"/>
              <path d="M2 16C2 13 5 11 9 11C13 11 16 13 16 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span>{user.firstName || user.username || 'User'}</span>
            <div className={styles.onlineDot}></div>
          </div>
        )}
      </div>
      
      <div className={styles.messageContainer}>
        {messages.length === 0 && (
          <div className={styles.welcomeMessage}>
            <div className={styles.welcomeOrbs}>
              <div className={styles.orb}></div>
              <div className={styles.orb}></div>
              <div className={styles.orb}></div>
            </div>
            <div className={styles.welcomeIcon}>
              <div className={styles.iconRings}>
                <div className={styles.ring}></div>
                <div className={styles.ring}></div>
              </div>
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                <circle cx="40" cy="40" r="36" stroke="currentColor" strokeWidth="3"/>
                <path d="M40 20V40L52 48" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                <circle cx="40" cy="40" r="12" fill="currentColor" opacity="0.2"/>
              </svg>
            </div>
            <h3>Welcome to AI Assistant</h3>
            <p>Start a conversation by asking a question about humanoid robotics</p>
            <div className={styles.welcomeSuggestions}>
              <button 
                className={styles.suggestionChip}
                onClick={() => {
                  setInput('What is humanoid robotics?');
                  setTimeout(() => handleSend(), 100);
                }}
              >
                <span>What is humanoid robotics?</span>
              </button>
              <button 
                className={styles.suggestionChip}
                onClick={() => {
                  setInput('Explain control systems');
                  setTimeout(() => handleSend(), 100);
                }}
              >
                <span>Explain control systems</span>
              </button>
              <button 
                className={styles.suggestionChip}
                onClick={() => {
                  setInput('AI in robotics');
                  setTimeout(() => handleSend(), 100);
                }}
              >
                <span>AI in robotics</span>
              </button>
            </div>
          </div>
        )}
        {messages.map((msg, index) => (
          <div key={index} className={`${styles.message} ${styles[msg.sender]}`}>
            <div className={styles.messageAvatar}>
              {msg.sender === 'user' ? (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="7" r="3" stroke="currentColor" strokeWidth="2"/>
                  <path d="M3 18C3 14 6 12 10 12C14 12 17 14 17 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="2"/>
                  <path d="M7 10L9 12L13 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </div>
            <div className={styles.messageContent}>
              <div className={styles.messageText}>
                {msg.text}
              </div>
              {msg.sources && msg.sources.length > 0 && (
                <div className={styles.sources}>
                  <div className={styles.sourcesHeader}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M8 1L10 6L15 7L11 11L12 16L8 13L4 16L5 11L1 7L6 6L8 1Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <strong>Sources</strong>
                  </div>
                  <ul>
                    {msg.sources.map((source, i) => (
                      <li key={i} title={source.location}>
                        {source.text}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className={`${styles.message} ${styles.bot} ${styles.loading}`}>
            <div className={styles.messageAvatar}>
              <div className={styles.typingIndicator}>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
            <div className={styles.messageContent}>
              <div className={styles.loadingText}>Thinking...</div>
            </div>
          </div>
        )}
      </div>
      
      <div className={styles.inputContainer}>
        <div className={styles.inputWrapper}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
            placeholder="Type your question here..."
            disabled={isLoading}
          />
          <button 
            onClick={handleSend} 
            disabled={isLoading || !input.trim()}
            className={styles.sendButton}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M18 2L9 11M18 2L12 18L9 11M18 2L2 8L9 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
