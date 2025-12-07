import React, { createContext, useState, useEffect, useContext } from 'react';

const PersonalizationContext = createContext();

export const usePersonalization = () => useContext(PersonalizationContext);

export const PersonalizationProvider = ({ children }) => {
  const [preferences, setPreferences] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    try {
      const storedPreferences = localStorage.getItem('userPreferences');
      if (storedPreferences) {
        setPreferences(JSON.parse(storedPreferences));
      } else {
        // Only open the modal on first visit if we are on the client
        setIsModalOpen(true);
      }
    } catch (error) {
      console.error("Could not access localStorage. Personalization will be disabled.", error);
    }
  }, []);

  useEffect(() => {
    if (preferences && preferences.level) {
      try {
        localStorage.setItem('userPreferences', JSON.stringify(preferences));

        // Trigger content personalization across the page
        personalizeCurrentPageContent(preferences.level);
      } catch (error) {
        console.error("Could not access localStorage. Personalization will be disabled.", error);
      }
    }
  }, [preferences]);

  // Function to extract text nodes from an element while preserving structure
  const extractTextNodes = (element) => {
    const textNodes = [];

    const walker = document.createTreeWalker(
      element,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: (node) => {
          // Only include text nodes that have actual content (not just whitespace)
          if (node.nodeValue.trim() !== '') {
            return NodeFilter.FILTER_ACCEPT;
          }
          return NodeFilter.FILTER_REJECT;
        }
      }
    );

    let node;
    while (node = walker.nextNode()) {
      textNodes.push(node);
    }

    return textNodes;
  };

  // Function to call the backend API to adjust content based on level
  const adjustContentByLevelAPI = async (text, level) => {
    try {
      const response = await fetch('http://localhost:8000/api/personalize-content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text, level }),
      });

      if (!response.ok) {
        throw new Error(`Personalization API error: ${response.status}`);
      }

      const data = await response.json();
      return data.adjusted_content;
    } catch (error) {
      console.error('Personalization API error:', error);
      return text; // Return original text if API call fails
    }
  };

  // Function to personalize content based on the selected level
  const personalizeCurrentPageContent = async (level) => {
    // Get the main content area
    const contentElement = document.querySelector('article div.markdown') || document.querySelector('article');
    if (!contentElement) return;

    // Use the CSS class approach to show/hide appropriately tagged content
    // This is a quick implementation that works with pre-tagged content
    document.body.classList.remove('persona-beginner', 'persona-intermediate', 'persona-expert');
    document.body.classList.add(`persona-${level.toLowerCase()}`);

    // For a more advanced implementation that modifies content dynamically,
    // we would extract text nodes, call the API to adjust them, and replace them
    // This is the enhanced version that actually calls the backend
    try {
      // Extract text nodes to be adjusted
      const textNodes = extractTextNodes(contentElement);

      // Process each text node with API
      for (let i = 0; i < Math.min(textNodes.length, 5); i++) { // Limit to prevent overloading API
        const node = textNodes[i];
        if (node.nodeValue.trim().length > 0) { // Only adjust non-empty text
          const adjustedText = await adjustContentByLevelAPI(node.nodeValue, level);
          node.nodeValue = adjustedText;
        }
      }
    } catch (error) {
      console.error('Error in content personalization:', error);
      // Fallback to CSS-based personalization
      document.body.classList.remove('persona-beginner', 'persona-intermediate', 'persona-expert');
      document.body.classList.add(`persona-${level.toLowerCase()}`);
    }
  };

  const value = {
    preferences,
    setPreferences,
    isModalOpen,
    setIsModalOpen,
  };

  return (
    <PersonalizationContext.Provider value={value}>
      {children}
    </PersonalizationContext.Provider>
  );
};
