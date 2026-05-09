import React from 'react';
import '../styles/components.css';

function Results({ quiz, userAnswers, onRetake }) {
  // Calculate score
  let correctCount = 0;
  const detailedResults = quiz.questions.map((question, index) => {
    const userAnswerIndex = userAnswers[index];
    const isCorrect = userAnswerIndex === question.correct_option_index;
    
    if (isCorrect) {
      correctCount++;
    }

    return {
      question: question.question,
      userAnswer: question.options[userAnswerIndex],
      correctAnswer: question.correct_answer,
      isCorrect,
      difficulty: question.difficulty,
      allOptions: question.options,
    };
  });

  const score = (correctCount / quiz.questions.length) * 100;
  const percentage = Math.round(score);

  const getScoreMessage = () => {
    if (percentage === 100) return "Perfect Score! 🎉";
    if (percentage >= 80) return "Excellent! 🌟";
    if (percentage >= 60) return "Good Job! 👍";
    if (percentage >= 40) return "Not Bad! 💪";
    return "Keep Practicing! 📚";
  };

  const getScoreColor = () => {
    if (percentage >= 80) return "#4CAF50";
    if (percentage >= 60) return "#2196F3";
    if (percentage >= 40) return "#FF9800";
    return "#F44336";
  };

  return (
    <div className="results-container">
      <div className="results-card">
        <div className="score-section">
          <h2>Your Results</h2>
          <div className="score-display">
            <div className="score-circle" style={{ borderColor: getScoreColor() }}>
              <span className="score-percentage">{percentage}%</span>
              <span className="score-fraction">{correctCount}/{quiz.questions.length}</span>
            </div>
            <p className="score-message">{getScoreMessage()}</p>
          </div>
        </div>

        <div className="stats-section">
          <div className="stat-box">
            <span className="stat-label">Correct</span>
            <span className="stat-value correct">{correctCount}</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">Incorrect</span>
            <span className="stat-value incorrect">
              {quiz.questions.length - correctCount}
            </span>
          </div>
          <div className="stat-box">
            <span className="stat-label">Accuracy</span>
            <span className="stat-value">{percentage}%</span>
          </div>
        </div>

        <div className="detailed-results">
          <h3>Question Review</h3>
          {detailedResults.map((result, index) => (
            <div
              key={index}
              className={`result-item ${result.isCorrect ? 'correct' : 'incorrect'}`}
            >
              <div className="result-header">
                <span className="result-number">Question {index + 1}</span>
                <span className={`result-status ${result.isCorrect ? 'correct' : 'incorrect'}`}>
                  {result.isCorrect ? '✓ Correct' : '✗ Incorrect'}
                </span>
              </div>

              <p className="result-question">{result.question}</p>

              <div className="result-answers">
                <div className="answer-row">
                  <span className="answer-label">Your Answer:</span>
                  <span className={`answer-value ${result.isCorrect ? 'correct' : 'incorrect'}`}>
                    {result.userAnswer}
                  </span>
                </div>

                {!result.isCorrect && (
                  <div className="answer-row">
                    <span className="answer-label">Correct Answer:</span>
                    <span className="answer-value correct">{result.correctAnswer}</span>
                  </div>
                )}
              </div>

              <span className="difficulty-badge" data-difficulty={result.difficulty}>
                {result.difficulty}
              </span>
            </div>
          ))}
        </div>

        <div className="results-actions">
          <button onClick={onRetake} className="retake-button">
            ← Take Another Quiz
          </button>
        </div>
      </div>
    </div>
  );
}

export default Results;
