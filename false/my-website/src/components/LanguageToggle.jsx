import React, { useState } from 'react';
import { usePersonalization } from '@site/src/components/Personalization/PersonalizationProvider';

// Translation API service
const translateToUrduAPI = async (text) => {
  try {
    const response = await fetch('http://localhost:8000/api/translate-to-urdu', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text }),
    });

    if (!response.ok) {
      throw new Error(`Translation API error: ${response.status}`);
    }

    const data = await response.json();
    return data.translated_text;
  } catch (error) {
    console.error('Translation API error:', error);
    throw error;
  }
};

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

// Function to translate content while preserving HTML structure
const translateElementStructure = async (element) => {
  // Clone the element to work with
  const clonedElement = element.cloneNode(true);

  // Extract all text nodes
  const textNodes = extractTextNodes(clonedElement);

  // Combine text for translation (separated by markers to track positions later)
  const textToTranslate = textNodes.map((node, index) =>
    `[[MARKER_${index}]]${node.nodeValue}`
  ).join('');

  // Limit content to a reasonable size for API call
  const limitedText = textToTranslate.substring(0, 3000);

  // Translate the combined text
  const translatedText = await translateToUrduAPI(limitedText);

  // Break the translation back into segments based on the markers
  const segmentRegex = /\[\[MARKER_(\d+)\]\]/g;
  const segments = [];
  let lastIndex = 0;
  let match;

  // Extract the text parts between markers
  while ((match = segmentRegex.exec(translatedText)) !== null) {
    // Add text before the marker
    if (match.index > lastIndex) {
      segments.push({
        index: parseInt(match[1]),
        text: translatedText.substring(lastIndex, match.index)
      });
    }
    lastIndex = match.index + match[0].length;
  }

  // Add the final segment
  if (lastIndex < translatedText.length) {
    segments.push({
      index: -1, // This shouldn't happen, but just in case
      text: translatedText.substring(lastIndex)
    });
  }

  // Find the original text segments that were translated
  const originalTextRegex = /\[\[MARKER_(\d+)\]\]/g;
  const newSegments = [];
  let lastOrigIndex = 0;

  while ((match = originalTextRegex.exec(limitedText)) !== null) {
    // Add text before this marker
    if (match.index > lastOrigIndex) {
      const originalPart = limitedText.substring(lastOrigIndex, match.index);
      const translatedPart = translatedText.substring(
        newSegments.length === 0 ? 0 : newSegments[newSegments.length - 1]['endIdx'],
        segmentRegex.lastIndex ? segmentRegex.lastIndex - match[0].length : translatedText.indexOf(`[[MARKER_${parseInt(match[1]) + 1}]]`, match.index)
      );

      newSegments.push({
        index: parseInt(match[1]),
        original: originalPart,
        translated: translatedPart
      });
    }
    lastOrigIndex = match.index + match[0].length;
  }

  // A simpler approach: create a mapping between original text nodes and translated segments
  const originalTexts = textNodes.map(node => node.nodeValue);
  const totalOriginalLength = originalTexts.reduce((sum, text) => sum + text.length, 0);

  // Just send each text node separately for translation
  const translatedTexts = [];

  for (let i = 0; i < Math.min(textNodes.length, 5); i++) { // Limit to prevent overloading API
    const text = textNodes[i].nodeValue;
    if (text.trim().length > 0) { // Only translate non-empty text
      try {
        const translated = await translateToUrduAPI(text);
        translatedTexts.push(translated);
      } catch (e) {
        // Fallback to original text if translation fails
        translatedTexts.push(text);
      }
    } else {
      translatedTexts.push(text);
    }
  }

  // Create a new element with translated text but same structure
  const newElement = element.cloneNode(true);
  const newTextNodes = extractTextNodes(newElement);

  // Replace text content with translated text
  for (let i = 0; i < Math.min(translatedTexts.length, newTextNodes.length); i++) {
    newTextNodes[i].nodeValue = translatedTexts[i];
  }

  // Apply Urdu-specific styling
  newElement.style.fontFamily = 'Noto Sans Arabic, Arial, sans-serif';
  newElement.style.direction = 'rtl';
  newElement.style.textAlign = 'right';

  return newElement;
};

const LanguageToggle = () => {
  const [isTranslating, setIsTranslating] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('english'); // 'english' or 'urdu'
  const [originalContent, setOriginalContent] = useState(null);
  const { preferences } = usePersonalization();

  const translateCurrentPage = async () => {
    setIsTranslating(true);

    try {
      // Get the main content area
      let mainContentElement = document.querySelector('article div.markdown');
      if (!mainContentElement) {
        // Fallback to article element
        mainContentElement = document.querySelector('article');
        if (!mainContentElement) {
          console.error('Could not find main article element');
          setIsTranslating(false);
          return;
        }
      }

      // Save original HTML content before translation
      setOriginalContent(mainContentElement.innerHTML);

      // Translate element structure preserving HTML
      const translatedElement = await translateElementStructure(mainContentElement);

      // Replace the content with the translated version
      mainContentElement.innerHTML = translatedElement.innerHTML;

      // Add the urdu-content class to ensure proper styling
      mainContentElement.classList.add('urdu-content');

      setCurrentLanguage('urdu');
    } catch (error) {
      console.error('Translation error:', error);
      alert('Error translating content: ' + error.message);
    } finally {
      setIsTranslating(false);
    }
  };

  const restoreOriginalContent = () => {
    const mainContentElement = document.querySelector('article div.markdown') || document.querySelector('article');
    if (mainContentElement && originalContent) {
      mainContentElement.innerHTML = originalContent;
      // Remove the urdu-content class when restoring
      mainContentElement.classList.remove('urdu-content');
      setCurrentLanguage('english');
    }
  };

  const toggleLanguage = () => {
    if (currentLanguage === 'english') {
      translateCurrentPage();
    } else {
      restoreOriginalContent();
    }
  };

  const buttonStyle = {
    background: 'linear-gradient(to right, #667eea, #764ba2, #f093fb)',
    color: 'white',
    padding: '0.625rem 1.25rem', // 10px 20px in rem units
    borderRadius: 'var(--radius-full)', // 25px is about the same as --radius-full
    border: 'none',
    cursor: isTranslating ? 'wait' : 'pointer',
    fontSize: 'var(--text-base)', // 16px
    fontWeight: '600',
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    transition: 'all 0.2s ease-in-out',
    boxShadow: 'var(--shadow-sm)',
    minWidth: '200px', // Ensure consistent width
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
      onClick={toggleLanguage}
      style={buttonStyle}
      onMouseOver={onMouseOver}
      onMouseOut={onMouseOut}
      disabled={isTranslating}
      className="button--gradient"
    >
      {isTranslating
        ? 'Translating...'
        : currentLanguage === 'english'
          ? 'Read in Urdu / اردو میں پڑھیں'
          : 'Read in English / انگریزی میں پڑھیں'}
    </button>
  );
};

export default LanguageToggle;