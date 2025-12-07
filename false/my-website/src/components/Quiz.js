import React, { useState } from 'react';

function Quiz({ quizData }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  if (!quizData || quizData.length === 0) {
    return <p>No quiz data available.</p>;
  }

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
  };

  const handleNextQuestion = () => {
    if (selectedOption === quizData[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
    setSelectedOption(null);
    if (currentQuestion + 1 < quizData.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setScore(0);
    setShowResults(false);
  };

  const currentQuizItem = quizData[currentQuestion];

  return (
    <div className="quiz-container">
      {!showResults ? (
        <div className="quiz-question">
          <h3>{currentQuizItem.question}</h3>
          <div className="quiz-options">
            {currentQuizItem.options.map((option, index) => (
              <button
                key={index}
                className={`button button--outline quiz-option ${selectedOption === option ? 'selected' : ''}`}
                onClick={() => handleOptionSelect(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <button
            className="button button--primary"
            onClick={handleNextQuestion}
            disabled={selectedOption === null}
          >
            {currentQuestion === quizData.length - 1 ? 'Finish Quiz' : 'Next Question'}
          </button>
        </div>
      ) : (
        <div className="quiz-results">
          <h3>Quiz Results</h3>
          <p>You scored {score} out of {quizData.length}</p>
          <button className="button button--secondary" onClick={handleRestartQuiz}>Restart Quiz</button>
        </div>
      )}
    </div>
  );
}

export default Quiz;