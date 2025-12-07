// Service to handle AI requests
const askAI = async (selectedText) => {
  try {
    // Construct the question for the AI
    const question = `Based on the following text: "${selectedText}", please provide more information, explanation, or insights.`;
    
    // Call the backend API to ask the question
    const response = await fetch('http://localhost:8000/api/ask', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ question }),
    });

    if (!response.ok) {
      throw new Error(`AI API error: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error calling AI API:', error);
    // Return a fallback response
    return {
      answer: "Sorry, I couldn't process your request right now. Please try again.",
      sources: []
    };
  }
};

export default askAI;