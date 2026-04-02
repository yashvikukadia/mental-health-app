import React, { useState, useEffect } from 'react';
import { db, userId, collection, addDoc, onSnapshot, query, orderBy } from '../firebase';

function Journaling() {
  const [entry, setEntry] = useState('');
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Listen to real-time updates from Firebase
    const q = query(collection(db, `users/${userId}/journals`), orderBy('timestamp', 'desc'));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const fetchedEntries = [];
      querySnapshot.forEach((doc) => {
        fetchedEntries.push({ id: doc.id, ...doc.data() });
      });
      setEntries(fetchedEntries);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleSave = async () => {
    if (!entry.trim()) return;
    
    const textEntry = entry.trim();
    setEntry(''); // clear inputs early for snappy UX

    try {
      await addDoc(collection(db, `users/${userId}/journals`), {
        text: textEntry,
        date: new Date().toLocaleDateString('en-US', { 
          weekday: 'short', month: 'short', day: 'numeric', 
          hour: '2-digit', minute: '2-digit' 
        }),
        timestamp: new Date().getTime()
      });
    } catch (e) {
      console.error("Error adding document: ", e);
      alert("Failed to save to cloud database.");
    }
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

      <div className="mt-4">
        <h5 className="mb-3 text-muted">Past Entries (Saved to Cloud ☁️)</h5>
        
        {loading && <p className="text-muted small">Loading your entries...</p>}
        
        {!loading && entries.length === 0 && (
            <p className="text-muted small">No prior entries found.</p>
        )}

        <div className="d-flex flex-column gap-3" style={{ maxHeight: '300px', overflowY: 'auto' }}>
          {entries.map(ent => (
            <div key={ent.id} className="p-3 bg-white rounded shadow-sm" style={{ opacity: 0.9 }}>
              <p className="mb-1">{ent.text}</p>
              <small className="text-muted">{ent.date}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Journaling;
