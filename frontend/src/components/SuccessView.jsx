import React from 'react';
import { Sparkles, Calendar, Clock, Utensils, Smile } from 'lucide-react';

const SuccessView = ({ responseData }) => {
  const formatDate = (dateString) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="invite-container celebration-view">
      <div className="heart-badge" style={{ fontSize: '5rem', animation: 'pulseHeart 1.2s infinite' }}>
        🥂✨
      </div>
      
      <h1>It's a Date!</h1>
      <p className="subtitle" style={{ fontSize: '1.2rem', color: '#ffccd5', marginBottom: '2rem' }}>
        I can't wait to see you! Here is what we locked in:
      </p>

      <div style={{
        textAlign: 'left',
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '16px',
        padding: '1.5rem',
        marginBottom: '2rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem' }}>
          <Calendar size={20} color="#ff758f" />
          <div>
            <div style={{ fontSize: '0.85rem', color: '#a39eb2' }}>Date</div>
            <div style={{ fontSize: '1.05rem', fontWeight: 600 }}>{formatDate(responseData.date)}</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem' }}>
          <Clock size={20} color="#ff758f" />
          <div>
            <div style={{ fontSize: '0.85rem', color: '#a39eb2' }}>Time</div>
            <div style={{ fontSize: '1.05rem', fontWeight: 600 }}>{responseData.time}</div>
          </div>
        </div>

        {responseData.foodPreferences && responseData.foodPreferences.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.8rem', marginBottom: '1rem' }}>
            <Utensils size={20} color="#ff758f" style={{ marginTop: '3px' }} />
            <div>
              <div style={{ fontSize: '0.85rem', color: '#a39eb2' }}>Menu Preferences</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.3rem' }}>
                {responseData.foodPreferences.map((food, idx) => (
                  <span key={idx} className="tag">{food}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {responseData.notes && (
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.8rem' }}>
            <Smile size={20} color="#ff758f" style={{ marginTop: '3px' }} />
            <div>
              <div style={{ fontSize: '0.85rem', color: '#a39eb2' }}>Your Note</div>
              <div style={{ fontSize: '1rem', fontStyle: 'italic', color: '#ffccd5', marginTop: '0.2rem' }}>
                "{responseData.notes}"
              </div>
            </div>
          </div>
        )}
      </div>

      <p style={{ color: '#a39eb2', fontSize: '0.95rem' }}>
        A notification with these details has been generated. <br />
        Get ready for a wonderful night! 🌹
      </p>
    </div>
  );
};

export default SuccessView;
