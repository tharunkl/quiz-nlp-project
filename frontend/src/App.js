import React, { useState } from 'react';
import QuizForm from './components/QuizForm';
import QuizDisplay from './components/QuizDisplay';
import Results from './components/Results';
import Loading from './components/Loading';
import './styles/App.css';

function App() {
  const [currentStep, setCurrentStep] = useState('form'); // form, quiz, results
  const [quizData, setQuizData] = useState(null);
  const [userAnswers, setUserAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleQuizGenerated = (quiz) => {
    setQuizData(quiz);
    setUserAnswers({});
    setCurrentStep('quiz');
    setError(null);
  };

  const handleQuizSubmit = (answers) => {
    setUserAnswers(answers);
    setCurrentStep('results');
  };

  const handleRetakeQuiz = () => {
    setCurrentStep('form');
    setQuizData(null);
    setUserAnswers({});
    setError(null);
  };

  const handleError = (errorMessage) => {
    setError(errorMessage);
    setLoading(false);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🎯 AI-Based Quiz Generator</h1>
        <p>Transform your text into engaging quizzes powered by NLP</p>
      </header>

      <main className="app-main">
        {error && (
          <div className="error-banner">
            <span className="error-close" onClick={() => setError(null)}>×</span>
            {error}
          </div>
        )}

        {loading && <Loading />}

        {!loading && currentStep === 'form' && (
          <QuizForm 
            onQuizGenerated={handleQuizGenerated} 
            setLoading={setLoading}
            onError={handleError}
          />
        )}

        {!loading && currentStep === 'quiz' && quizData && (
          <QuizDisplay 
            quiz={quizData} 
            onSubmit={handleQuizSubmit}
            initialAnswers={userAnswers}
          />
        )}

        {!loading && currentStep === 'results' && quizData && (
          <Results 
            quiz={quizData} 
            userAnswers={userAnswers}
            onRetake={handleRetakeQuiz}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>© 2026 AI-Based Quiz Generator | Built with React & FastAPI</p>
      </footer>
    </div>
  );
}

export default App;
