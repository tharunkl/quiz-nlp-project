
import React, { useState } from 'react';
import { generateQuiz, uploadDocument } from "../services/api";
import '../styles/components.css';

function QuizForm({ onQuizGenerated, setLoading, onError }) {

  const [text, setText] = useState('');
  const [numQuestions, setNumQuestions] = useState(5);
  const [characterCount, setCharacterCount] = useState(0);
  const [file, setFile] = useState(null);
  const [inputMode, setInputMode] = useState('text');

  // =========================
  // HANDLE TEXT CHANGE
  // =========================

  const handleTextChange = (e) => {

    const value = e.target.value;

    setText(value);
    setCharacterCount(value.length);
  };

  // =========================
  // HANDLE FILE CHANGE
  // =========================

  const handleFileChange = (e) => {

    setFile(e.target.files[0] || null);
  };

  // =========================
  // SWITCH INPUT MODE
  // =========================

  const handleInputModeChange = (mode) => {

    setInputMode(mode);

    setFile(null);
    setText('');
    setCharacterCount(0);
  };

  // =========================
  // SUBMIT FORM
  // =========================

  const handleSubmit = async (e) => {

    e.preventDefault();

    // TEXT VALIDATION
    if (inputMode === 'text') {

      if (!text.trim()) {

        onError('Please enter some text');
        return;
      }

      if (text.trim().length < 20) {

        onError('Text must be at least 20 characters long');
        return;
      }
    }

    // FILE VALIDATION
    else if (inputMode === 'file') {

      if (!file) {

        onError('Please select a document');
        return;
      }

      const allowedTypes = [
        'text/plain',
        'application/pdf',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ];

      if (
        !allowedTypes.includes(file.type) &&
        !file.name.endsWith('.docx')
      ) {

        onError('Only TXT, PDF, and DOCX files are supported');
        return;
      }
    }

    // QUESTION COUNT VALIDATION
    if (numQuestions < 1 || numQuestions > 20) {

      onError('Number of questions must be between 1 and 20');
      return;
    }

    setLoading(true);

    try {

      let quiz;

      // =========================
      // GENERATE FROM TEXT
      // =========================

      if (inputMode === 'text') {

        quiz = await generateQuiz({
          text: text,
          num_questions: numQuestions
        });
      }

      // =========================
      // GENERATE FROM FILE
      // =========================

      else {

        const formData = new FormData();

        formData.append("file", file);
        formData.append("num_questions", numQuestions);

        quiz = await uploadDocument(formData);
      }

      onQuizGenerated(quiz);

    } catch (error) {

      console.error(error);

      onError(
        error.message || 'Failed to generate quiz'
      );

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="quiz-form-container">

      <div className="form-card">

        <h2>Create Your Quiz</h2>

        <p className="form-subtitle">
          Enter text or upload a document to generate questions
        </p>

        {/* =========================
            INPUT MODE BUTTONS
        ========================== */}

        <div
          className="input-mode-toggle"
          style={{ marginBottom: 16 }}
        >

          <button
            type="button"
            className={
              inputMode === 'text'
                ? 'toggle-btn active'
                : 'toggle-btn'
            }
            onClick={() => handleInputModeChange('text')}
          >
            Paste Text
          </button>

          <button
            type="button"
            className={
              inputMode === 'file'
                ? 'toggle-btn active'
                : 'toggle-btn'
            }
            onClick={() => handleInputModeChange('file')}
          >
            Upload Document
          </button>

        </div>

        {/* =========================
            FORM
        ========================== */}

        <form onSubmit={handleSubmit}>

          {/* =========================
              TEXT INPUT
          ========================== */}

          {inputMode === 'text' ? (

            <div className="form-group">

              <label htmlFor="text-input">

                <span className="label-text">
                  Paste Your Text
                </span>

                <span className="character-count">
                  {characterCount} characters
                </span>

              </label>

              <textarea
                id="text-input"
                value={text}
                onChange={handleTextChange}
                placeholder="Enter your text here... (minimum 20 characters)"
                rows={10}
                className="form-textarea"
              />

              {text.trim().length > 0 &&
                text.trim().length < 20 && (

                <small className="error-text">

                  Need at least
                  {' '}
                  {20 - text.trim().length}
                  {' '}
                  more characters

                </small>
              )}

            </div>

          ) : (

            // =========================
            // FILE INPUT
            // =========================

            <div className="form-group">

              <label htmlFor="file-input">

                <span className="label-text">
                  Upload Document
                </span>

                <span className="label-hint">
                  (TXT, PDF, DOCX)
                </span>

              </label>

              <input
                id="file-input"
                type="file"
                accept=".txt,application/pdf,.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={handleFileChange}
                className="form-input"
              />

              {file && (

                <small className="file-info">
                  Selected: {file.name}
                </small>

              )}

            </div>
          )}

          {/* =========================
              QUESTION COUNT
          ========================== */}

          <div className="form-group">

            <label htmlFor="num-questions">

              <span className="label-text">
                Number of Questions
              </span>

              <span className="label-hint">
                (1-20)
              </span>

            </label>

            <div className="number-input-group">

              <input
                id="num-questions"
                type="number"
                min="1"
                max="20"
                value={numQuestions}
                onChange={(e) =>
                  setNumQuestions(
                    parseInt(e.target.value) || 1
                  )
                }
                className="form-input"
              />

              <input
                type="range"
                min="1"
                max="20"
                value={numQuestions}
                onChange={(e) =>
                  setNumQuestions(
                    parseInt(e.target.value)
                  )
                }
                className="form-range"
              />

            </div>

          </div>

          {/* =========================
              SUBMIT BUTTON
          ========================== */}

          <button
            type="submit"
            className="submit-button"
          >
            Generate Quiz
          </button>

        </form>

        {/* =========================
            TIPS
        ========================== */}

        <div className="form-tips">

          <h4>💡 Tips for Better Results:</h4>

          <ul>

            <li>
              Use informative, well-structured text
            </li>

            <li>
              Include facts, concepts, and definitions
            </li>

            <li>
              Use paragraphs or full sentences
            </li>

            <li>
              Longer text produces better quizzes
            </li>

          </ul>

        </div>

      </div>

    </div>
  );
}

export default QuizForm;

