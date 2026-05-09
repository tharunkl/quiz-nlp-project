import React from 'react';
import '../styles/components.css';

function Loading() {
  return (
    <div className="loading-container">
      <div className="loading-card">
        <div className="spinner"></div>
        <h2>Generating Quiz...</h2>
        <p>Our AI is analyzing your text and creating questions</p>
      </div>
    </div>
  );
}

export default Loading;
