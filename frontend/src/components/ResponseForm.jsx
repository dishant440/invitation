import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Utensils, MessageSquare, Sparkles } from 'lucide-react';

const foodOptions = [
  "🍝 Italian Pasta/Pizza",
  "🍣 Sushi / Japanese",
  "🌶️ Indian Cuisine",
  "🍔 Burgers & Fries",
  "🌮 Mexican Tacos",
  "🧁 Sweet Desserts",
  "🍷 Drinks & Appetizers",
  "✨ Surprise Me!"
];

const ResponseForm = ({ onSubmitSuccess }) => {
  const [inviteeName, setInviteeName] = useState("Special Someone");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [selectedFoods, setSelectedFoods] = useState([]);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const name = params.get('name');
    if (name) {
      setInviteeName(decodeURIComponent(name));
    }
  }, []);

  const toggleFood = (food) => {
    if (selectedFoods.includes(food)) {
      setSelectedFoods(selectedFoods.filter(item => item !== food));
    } else {
      setSelectedFoods([...selectedFoods, food]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!date || !time) {
      setError("Please pick both a date and time!");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch('http://localhost:5000/api/responses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inviteeName,
          accepted: true,
          date,
          time,
          foodPreferences: selectedFoods,
          notes
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to save your response.');
      }

      const data = await response.json();
      onSubmitSuccess(data);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="invite-container celebration-view">
      <div className="heart-badge">💖</div>
      <h2 className="form-title">Let's Make It Special!</h2>
      <p className="subtitle" style={{ marginBottom: '1.5rem' }}>
        Yay! I'm so excited. Let's decide when and what we should enjoy! 🥂
      </p>

      {error && (
        <div style={{ color: '#ff4d6d', marginBottom: '1rem', fontSize: '0.95rem' }}>
          ⚠️ {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Date Field */}
        <div className="form-group">
          <label className="form-label">
            <Calendar size={16} style={{ verticalAlign: 'middle', marginRight: '5px' }} />
            Pick a Date:
          </label>
          <input
            type="date"
            className="input-field"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            min={new Date().toISOString().split('T')[0]}
          />
        </div>

        {/* Time Field */}
        <div className="form-group">
          <label className="form-label">
            <Clock size={16} style={{ verticalAlign: 'middle', marginRight: '5px' }} />
            Pick a Time:
          </label>
          <input
            type="time"
            className="input-field"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
          />
        </div>

        {/* Food Preferences */}
        <div className="form-group">
          <label className="form-label">
            <Utensils size={16} style={{ verticalAlign: 'middle', marginRight: '5px' }} />
            What kind of food are we having?
          </label>
          <div className="checkbox-grid">
            {foodOptions.map((food) => (
              <div
                key={food}
                className={`checkbox-tile ${selectedFoods.includes(food) ? 'selected' : ''}`}
                onClick={() => toggleFood(food)}
              >
                {food}
              </div>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="form-group">
          <label className="form-label">
            <MessageSquare size={16} style={{ verticalAlign: 'middle', marginRight: '5px' }} />
            Any notes, requests, or cute messages?
          </label>
          <textarea
            className="input-field"
            rows="3"
            placeholder="E.g., I'm allergic to peanuts, or I can't wait! ❤️"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            style={{ resize: 'none' }}
          ></textarea>
        </div>

        {/* Submit */}
        <button type="submit" className="btn btn-submit" disabled={loading}>
          <Sparkles size={16} /> {loading ? "Saving date..." : "Lock in the Date!"}
        </button>
      </form>
    </div>
  );
};

export default ResponseForm;
