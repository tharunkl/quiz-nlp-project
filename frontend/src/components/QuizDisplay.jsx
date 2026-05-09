import React, { useState } from 'react';
import '../styles/components.css';

function QuizDisplay({ quiz, onSubmit, initialAnswers }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState(initialAnswers || {});

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;

  const handleAnswerSelect = (optionIndex) => {
    setAnswers({
      ...answers,
      [currentQuestionIndex]: optionIndex,
    });
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmitQuiz = () => {
    // Check if all questions are answered
    const allAnswered = quiz.questions.every((_, idx) => answers[idx] !== undefined);
    
    if (!allAnswered) {
      alert('Please answer all questions before submitting');
      return;
    }

    onSubmit(answers);
  };

  // ...removed unused isAnswered variable...
  const allAnswered = quiz.questions.every((_, idx) => answers[idx] !== undefined);

  return (
    <div className="quiz-display-container">
      <div className="quiz-card">
        <div className="quiz-header">
          <div className="progress-info">
            <span className="question-counter">
              Question {currentQuestionIndex + 1} of {quiz.questions.length}
            </span>
            <span className="difficulty-badge" data-difficulty={currentQuestion.difficulty}>
              {currentQuestion.difficulty.charAt(0).toUpperCase() + currentQuestion.difficulty.slice(1)}
            </span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        <div className="quiz-content">
          <h3 className="question-text">{currentQuestion.question}</h3>

          <div className="options-container">
            {currentQuestion.options.map((option, index) => (
              <label key={index} className="option-label">
                <input
                  type="radio"
                  name="answer"
                  value={index}
                  checked={answers[currentQuestionIndex] === index}
                  onChange={() => handleAnswerSelect(index)}
                  className="option-input"
                />
                <span className="option-text">{option}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="quiz-footer">
          <div className="button-group">
            <button
              onClick={handlePreviousQuestion}
              disabled={currentQuestionIndex === 0}
              className="nav-button"
            >
              ← Previous
            </button>

            <div className="answered-indicator">
              {Object.keys(answers).length} of {quiz.questions.length} answered
            </div>

            {currentQuestionIndex < quiz.questions.length - 1 ? (
              <button
                onClick={handleNextQuestion}
                className="nav-button"
              >
                Next →
              </button>
            ) : (
              <button
                onClick={handleSubmitQuiz}
                disabled={!allAnswered}
                className="submit-button"
              >
                Submit Quiz
              </button>
            )}
          </div>
        </div>

        <div className="question-preview">
          <h4>Navigation:</h4>
          <div className="preview-items">
            {quiz.questions.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuestionIndex(index)}
                className={`preview-item ${
                  index === currentQuestionIndex ? 'active' : ''
                } ${answers[index] !== undefined ? 'answered' : ''}`}
                title={`Question ${index + 1}`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuizDisplay;
