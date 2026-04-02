import React, { useState, useEffect } from 'react';

function Journaling() {
  const [entry, setEntry] = useState('');
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    const savedEntries = JSON.parse(localStorage.getItem('journalEntries') || '[]');
    setEntries(savedEntries);
  }, []);

  const handleSave = () => {
    if (!entry.trim()) return;
    
    const newEntry = {
      id: Date.now(),
      text: entry.trim(),
      date: new Date().toLocaleDateString('en-US', { 
        weekday: 'short', month: 'short', day: 'numeric', 
        hour: '2-digit', minute: '2-digit' 
      })
    };
    
    const newEntries = [newEntry, ...entries];
    setEntries(newEntries);
    localStorage.setItem('journalEntries', JSON.stringify(newEntries));
    setEntry('');
  };

  return (
    <div className="glass-card fade-in" style={{ animationDelay: '0.2s' }}>
      <h3 className="mb-4"><i className="bi bi-journal-text me-2"></i>Daily Journal</h3>
      <div className="mb-4">
        <textarea
          className="form-control form-control-glass w-100"
          rows="4"
          placeholder="What's going on in your mind today? Let it out..."
          value={entry}
          onChange={(e) => setEntry(e.target.value)}
        ></textarea>
        <div className="d-flex justify-content-end mt-3">
          <button className="premium-btn" onClick={handleSave}>
            Save Thoughts
          </button>
        </div>
      </div>

      {entries.length > 0 && (
        <div className="mt-4">
          <h5 className="mb-3 text-muted">Past Entries</h5>
          <div className="d-flex flex-column gap-3" style={{ maxHeight: '300px', overflowY: 'auto' }}>
            {entries.map(ent => (
              <div key={ent.id} className="p-3 bg-white rounded shadow-sm" style={{ opacity: 0.9 }}>
                <p className="mb-1">{ent.text}</p>
                <small className="text-muted">{ent.date}</small>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Journaling;
