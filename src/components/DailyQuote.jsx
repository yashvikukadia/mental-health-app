import React, { useState, useEffect } from 'react';

const quotes = [
  "You don't have to control your thoughts. You just have to stop letting them control you.",
  "Your mental health is a priority. Your happiness is an essential. Your self-care is a necessity.",
  "Mental health problems don’t define who you are. They are something you experience.",
  "What mental health needs is more sunlight, more candor, and more unashamed conversation.",
  "There is a crack in everything, that’s how the light gets in.",
  "You, yourself, as much as anybody in the entire universe, deserve your love and affection.",
  "Tough times never last, but tough people do.",
  "Promise me you'll always remember: You're braver than you believe, and stronger than you seem, and smarter than you think.",
  "Sometimes the people around you won't understand your journey. They don't need to, it's not for them.",
  "Healing takes time, and asking for help is a courageous step."
];

function DailyQuote() {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    // Generate a new quote once per day based on the date
    const today = new Date().toDateString();
    let savedData = JSON.parse(localStorage.getItem("dailyQuoteData") || "{}");

    if (savedData.date === today) {
      setQuote(savedData.quote);
    } else {
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
      setQuote(randomQuote);
      localStorage.setItem("dailyQuoteData", JSON.stringify({ date: today, quote: randomQuote }));
    }
  }, []);

  return (
    <div className="glass-card text-center fade-in">
      <h3 className="mb-4">🌟 Quote of the Day</h3>
      <p className="quote-text px-md-4">"{quote}"</p>
    </div>
  );
}

export default DailyQuote;
