import React from 'react';
import DailyQuote from './components/DailyQuote';
import MoodTracker from './components/MoodTracker';
import Journaling from './components/Journaling';
import Affirmations from './components/Affirmations';

function App() {
  return (
    <div className="container py-5">
      <header className="mb-5 text-center fade-in">
        <h1 className="display-4 fw-bold" style={{ color: '#4a4a4a' }}>
          Mind<span style={{ color: '#667eea' }}>Space</span>
        </h1>
        <p className="lead text-muted">Your personal mental wellness companion.</p>
      </header>

      <div className="row g-4 justify-content-center">
        {/* Left Column */}
        <div className="col-lg-6 col-md-12">
          <DailyQuote />
          <Affirmations />
        </div>

        {/* Right Column */}
        <div className="col-lg-6 col-md-12">
          <MoodTracker />
          <Journaling />
        </div>
      </div>
      
      <footer className="mt-5 text-center text-muted fade-in" style={{ animationDelay: '0.5s' }}>
        <p>Take your time. Healing is a journey, not a destination.</p>
      </footer>
    </div>
  );
}

export default App;
