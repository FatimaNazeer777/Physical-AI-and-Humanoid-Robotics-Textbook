import React, { useState, useEffect } from 'react';
import AskAIButton from './AskAIButton';
import useTextSelection from './useTextSelection';
import askAIService from './askAIService';

// Component that wraps content to provide Ask AI functionality
const AskAIProvider = ({ children }) => {
  const { selectedText, selectionPosition, isSelectionActive, clearSelection } = useTextSelection();
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState(null);
  const [responseElement, setResponseElement] = useState(null);

  const handleAskAI = async (text) => {
    setIsLoading(true);
    setAiResponse(null);

    try {
      const response = await askAIService(text);

      // Get the selection and identify where to insert the response
      const selection = window.getSelection();
      if (selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);

        // Create a new div element to hold the response
        const responseContainer = document.createElement('div');
        responseContainer.id = 'ai-response-bubble';
        responseContainer.style.cssText = `
          position: relative;
          display: block;
          margin: 15px 0;
          padding: 15px;
          background: #f8f9ff;
          border: 1px solid #667eea;
          border-radius: 8px;
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
          font-family: inherit;
          font-size: 14px;
          line-height: 1.5;
          color: #333;
          border-left: 4px solid #667eea;
          max-width: 100%;
        `;

        // Build the response content
        let responseHTML = `
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; padding-bottom: 8px; border-bottom: 1px solid #eef1ff;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 18px;">🤖</span>
              <strong style="color: #667eea; font-size: 16px;">AI Assistant</strong>
            </div>
            <button id="close-ai-response" style="
              background: #f0f0f0;
              border: none;
              border-radius: 50%;
              width: 24px;
              height: 24px;
              font-size: 16px;
              cursor: pointer;
              display: flex;
              align-items: center;
              justify-content: center;
              color: #666;
            ">×</button>
          </div>
          <div style="color: #333; margin-bottom: 10px; min-height: 20px;">${response.answer}</div>
        `;

        // Add sources if available
        if (response.sources && response.sources.length > 0) {
          responseHTML += `
            <div style="margin-top: 12px; padding-top: 10px; border-top: 1px dashed #e0e0e0; font-size: 12px; color: #666;">
              <strong style="color: #667eea;">Sources:</strong>
              <ul style="margin: 5px 0 0 0; padding-left: 18px; list-style-type: disc;">
        `;
          response.sources.forEach((source, index) => {
            responseHTML += `<li style="margin-bottom: 5px; line-height: 1.4;">${source.text && source.text.substring(0, 80)}...</li>`;
          });
          responseHTML += `</ul></div>`;
        }

        responseContainer.innerHTML = responseHTML;

        // Find the closest paragraph or content element that contains the selection
        let containerElement = range.commonAncestorContainer;

        // If the container is a text node, go to its parent element
        if (containerElement.nodeType === Node.TEXT_NODE) {
          containerElement = containerElement.parentElement;
        }

        // Keep traversing up the DOM until we find a suitable container
        // or reach a high-level element like article, div.markdown, etc.
        while (
          containerElement &&
          containerElement.nodeType === Node.ELEMENT_NODE &&
          !['ARTICLE', 'SECTION', 'DIV'].includes(containerElement.tagName) &&
          !containerElement.classList.contains('markdown') &&
          containerElement.childElementCount > 0
        ) {
          if (containerElement === document.body) break;
          containerElement = containerElement.parentElement;
        }

        // If we found a suitable container, try to insert after the current parent of the selection
        // Let's find the specific element that contains the selection
        let elementToInsertAfter = range.startContainer;

        // Traverse up until we find an element node
        while (elementToInsertAfter && elementToInsertAfter.nodeType !== Node.ELEMENT_NODE) {
          elementToInsertAfter = elementToInsertAfter.parentNode;
        }

        // If the element is a text node's parent, we should find the closest block element
        if (elementToInsertAfter && elementToInsertAfter.nodeType === Node.ELEMENT_NODE) {
          // Insert the response after the element that contains the selection
          elementToInsertAfter.parentNode.insertBefore(responseContainer, elementToInsertAfter.nextSibling);
        } else {
          // Fallback to the original range-based insertion if we can't find a suitable parent
          range.insertNode(responseContainer);
        }

        // Add event listener to the close button
        const closeBtn = document.getElementById('close-ai-response');
        if (closeBtn) {
          closeBtn.addEventListener('click', () => {
            const bubble = document.getElementById('ai-response-bubble');
            if (bubble) bubble.remove();
          });
        }

        setResponseElement(responseContainer);
      }
    } catch (error) {
      console.error("Error getting AI response:", error);

      // Create error response element
      const selection = window.getSelection();
      if (selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);

        const errorContainer = document.createElement('div');
        errorContainer.id = 'ai-response-bubble';
        errorContainer.style.cssText = `
          position: relative;
          display: block;
          margin: 15px 0;
          padding: 15px;
          background: #fff5f5;
          border: 1px solid #ff6b6b;
          border-radius: 8px;
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
          font-family: inherit;
          font-size: 14px;
          line-height: 1.5;
          color: #333;
          border-left: 4px solid #ff6b6b;
        `;

        errorContainer.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; padding-bottom: 8px; border-bottom: 1px solid #ffe0e0;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 18px;">⚠️</span>
              <strong style="color: #d63031; font-size: 16px;">AI Assistant Error</strong>
            </div>
            <button id="close-ai-response" style="
              background: #f0f0f0;
              border: none;
              border-radius: 50%;
              width: 24px;
              height: 24px;
              font-size: 16px;
              cursor: pointer;
              display: flex;
              align-items: center;
              justify-content: center;
              color: #666;
            ">×</button>
          </div>
          <div style="color: #d63031;">Sorry, there was an error getting the AI response. Please try again.</div>
        `;

        // Find the appropriate insertion point for the error message as well
        let elementToInsertAfter = range.startContainer;

        // Traverse up until we find an element node
        while (elementToInsertAfter && elementToInsertAfter.nodeType !== Node.ELEMENT_NODE) {
          elementToInsertAfter = elementToInsertAfter.parentNode;
        }

        if (elementToInsertAfter && elementToInsertAfter.nodeType === Node.ELEMENT_NODE) {
          // Insert the error response after the element that contains the selection
          elementToInsertAfter.parentNode.insertBefore(errorContainer, elementToInsertAfter.nextSibling);
        } else {
          // Fallback to the original range-based insertion if we can't find a suitable parent
          range.insertNode(errorContainer);
        }

        // Add event listener to the close button
        const closeBtn = document.getElementById('close-ai-response');
        if (closeBtn) {
          closeBtn.addEventListener('click', () => {
            const bubble = document.getElementById('ai-response-bubble');
            if (bubble) bubble.remove();
          });
        }
      }
    } finally {
      setIsLoading(false);
      clearSelection(); // Clear selection after processing
    }
  };

  // Clean up when component unmounts
  useEffect(() => {
    return () => {
      if (responseElement) {
        responseElement.remove();
      }
    };
  }, [responseElement]);

  return (
    <>
      {children}
      <AskAIButton
        selectedText={selectedText}
        isVisible={isSelectionActive && !isLoading}
        buttonPosition={selectionPosition}
        onAskAI={handleAskAI}
      />
    </>
  );
};

export default AskAIProvider;