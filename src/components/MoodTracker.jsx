import React, { useState, useEffect } from 'react';
import { db, userId, doc, setDoc, onSnapshot } from '../firebase';

const MOODS = [
  { emoji: '😠', label: 'Angry', value: 1 },
  { emoji: '😢', label: 'Sad', value: 2 },
  { emoji: '😐', label: 'Neutral', value: 3 },
  { emoji: '🙂', label: 'Good', value: 4 },
  { emoji: '🤩', label: 'Awesome', value: 5 }
];

function MoodTracker() {
  const [selectedMood, setSelectedMood] = useState(null);

  useEffect(() => {
    // Listen to today's mood from Firebase
    const todayStr = new Date().toDateString();
    
    const moodRef = doc(db, `users/${userId}/moods`, todayStr);
    const unsubscribe = onSnapshot(moodRef, (docSnap) => {
      if (docSnap.exists()) {
        setSelectedMood(docSnap.data().value);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleMoodSelect = async (value) => {
    setSelectedMood(value); // optimistic update
    
    const todayStr = new Date().toDateString();
    
    try {
      // Save mood for today replacing any existing mood for today
      await setDoc(doc(db, `users/${userId}/moods`, todayStr), {
        date: new Date().toISOString(),
        value: value,
        timestamp: new Date().getTime()
      });
    } catch (e) {
      console.error("Error saving mood: ", e);
    }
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
          Mood logged to Cloud Database ☁️
        </p>
      )}
    </div>
  );
}

export default MoodTracker;
