import { useState, useEffect } from 'react';

// Custom hook for handling text selection
const useTextSelection = () => {
  const [selectedText, setSelectedText] = useState('');
  const [selectionPosition, setSelectionPosition] = useState({ x: 0, y: 0 });
  const [isSelectionActive, setIsSelectionActive] = useState(false);

  useEffect(() => {
    const handleSelection = () => {
      const selection = window.getSelection();
      const text = selection.toString().trim();
      
      if (text.length > 0) {
        // Get the position of the selection
        if (selection.rangeCount > 0) {
          const range = selection.getRangeAt(0);
          const rect = range.getBoundingClientRect();
          
          // Position the button at the top center of the selection
          setSelectionPosition({
            x: rect.left + rect.width / 2,
            y: rect.top - 10 // 10px above the selection
          });
          
          setSelectedText(text);
          setIsSelectionActive(true);
        }
      } else {
        setIsSelectionActive(false);
      }
    };

    const handleMouseUp = () => {
      setTimeout(handleSelection, 0); // Allow selection to complete
    };

    const handleKeyUp = (e) => {
      if (e.key === 'Escape') {
        setIsSelectionActive(false);
      }
    };

    // Add event listeners
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('keyup', handleKeyUp);

    // Cleanup event listeners
    return () => {
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Function to clear selection
  const clearSelection = () => {
    setIsSelectionActive(false);
    setSelectedText('');
    window.getSelection().removeAllRanges();
  };

  return {
    selectedText,
    selectionPosition,
    isSelectionActive,
    clearSelection
  };
};

export default useTextSelection;