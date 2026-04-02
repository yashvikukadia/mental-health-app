import React, { useState, useEffect } from 'react';

const MOODS = [
  { emoji: '😠', label: 'Angry', value: 1 },
  { emoji: '😢', label: 'Sad', value: 2 },
  { emoji: '😐', label: 'Neutral', value: 3 },
  { emoji: '🙂', label: 'Good', value: 4 },
  { emoji: '🤩', label: 'Awesome', value: 5 }
];

function MoodTracker() {
  const [selectedMood, setSelectedMood] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem('moodHistory') || '[]');
    setHistory(savedHistory);
    
    // Check if we logged a mood today
    const today = new Date().toDateString();
    const todaysMood = savedHistory.find(h => new Date(h.date).toDateString() === today);
    if (todaysMood) {
      setSelectedMood(todaysMood.value);
    }
  }, []);

  const handleMoodSelect = (value) => {
    setSelectedMood(value);
    
    const todayStr = new Date().toDateString();
    const newEntry = { date: new Date().toISOString(), value };
    
    setHistory(prev => {
      // Remove any existing entry for today
      const filtered = prev.filter(h => new Date(h.date).toDateString() !== todayStr);
      const newHistory = [newEntry, ...filtered];
      localStorage.setItem('moodHistory', JSON.stringify(newHistory));
      return newHistory;
    });
  };

  return (
    <div className="glass-card fade-in" style={{ animationDelay: '0.1s' }}>
      <h3 className="mb-4">How are you feeling today?</h3>
      
      <div className="d-flex justify-content-between my-4 px-2">
        {MOODS.map(mood => (
          <button
            key={mood.value}
            className={`emoji-btn ${selectedMood === mood.value ? 'active' : ''}`}
            onClick={() => handleMoodSelect(mood.value)}
            title={mood.label}
          >
            {mood.emoji}
          </button>
        ))}
      </div>
      
      {selectedMood && (
        <p className="text-muted text-center mt-3">
          Mood logged successfully! Keep tracking every day.
        </p>
      )}
    </div>
  );
}

export default MoodTracker;
