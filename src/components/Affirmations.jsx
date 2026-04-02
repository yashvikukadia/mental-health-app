import React, { useState } from 'react';

const affirmationsList = [
  "I am doing my best, and that is enough.",
  "I give myself permission to do what is right for me.",
  "I am confident in my ability to handle whatever comes my way.",
  "I choose to be kind to myself and love myself unconditionally.",
  "My possibilities are endless.",
  "I am worthy of all the good things that happen to me.",
  "I inhale peace and exhale worry.",
  "I am strong and resilient.",
  "Every day is a fresh start.",
  "I trust the journey."
];

function Affirmations() {
  const [index, setIndex] = useState(0);

  const nextAffirmation = () => {
    setIndex((prevIndex) => (prevIndex + 1) % affirmationsList.length);
  };

  return (
    <div className="glass-card text-center fade-in" style={{ animationDelay: '0.3s' }}>
      <h3 className="mb-4">🌱 Positive Affirmation</h3>
      
      <div className="my-4 py-3" style={{ minHeight: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p className="affirmation-text mb-0" key={index}>
          "{affirmationsList[index]}"
        </p>
      </div>
      
      <button className="premium-btn text-white mt-2" onClick={nextAffirmation}>
        <i className="bi bi-arrow-clockwise me-2"></i> Next Affirmation
      </button>
    </div>
  );
}

export default Affirmations;
