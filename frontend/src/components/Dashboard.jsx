import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Trash2, ArrowLeft, RefreshCw, Star } from 'lucide-react';

const Dashboard = ({ onBack }) => {
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const fetchResponses = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetch('http://localhost:5000/api/responses');
        if (!response.ok) {
          throw new Error('Failed to fetch responses from server.');
        }
        const data = await response.json();
        setResponses(data);
      } catch (err) {
        setError(err.message || 'Server connection failed.');
      } finally {
        setLoading(false);
      }
    };

    fetchResponses();
  }, [refreshKey]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this response?")) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/responses/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete the response.');
      }

      // Refresh data
      setRefreshKey(prev => prev + 1);
    } catch (err) {
      alert(err.message);
    }
  };

  // Compute aggregate statistics
  const totalAccepted = responses.length;
  const foodTally = {};
  responses.forEach(r => {
    r.foodPreferences?.forEach(f => {
      foodTally[f] = (foodTally[f] || 0) + 1;
    });
  });

  const topFoods = Object.entries(foodTally)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  const formatDate = (dateStr) => {
    try {
      const options = { month: 'short', day: 'numeric', year: 'numeric' };
      return new Date(dateStr).toLocaleDateString(undefined, options);
    } catch (e) {
      return dateStr;
    }
  };

  const formatAddedTime = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleString();
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <div className="dashboard-container celebration-view">
      <div className="dashboard-header">
        <div>
          <h1 style={{ fontSize: '1.8rem', marginBottom: '0.2rem', textAlign: 'left' }}>
            Invitation Dashboard
          </h1>
          <p style={{ color: '#a39eb2', fontSize: '0.9rem' }}>
            Monitor dinner acceptances and preferences
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.8rem' }}>
          <button
            className="btn btn-back"
            onClick={() => setRefreshKey(prev => prev + 1)}
            style={{ padding: '0.5rem 0.8rem', fontSize: '0.9rem', marginTop: 0 }}
          >
            <RefreshCw size={16} /> Refresh
          </button>
          <button
            className="btn btn-back"
            onClick={onBack}
            style={{ padding: '0.5rem 0.8rem', fontSize: '0.9rem', marginTop: 0 }}
          >
            <ArrowLeft size={16} /> Main Invite
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem'
      }}>
        <div style={{
          background: 'rgba(255, 77, 109, 0.08)',
          border: '1px solid rgba(255, 77, 109, 0.2)',
          borderRadius: '16px',
          padding: '1.2rem',
          textAlign: 'left'
        }}>
          <div style={{ fontSize: '0.85rem', color: '#ffccd5' }}>Total Acceptances</div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#ff758f', marginTop: '0.3rem' }}>
            {totalAccepted} ❤️
          </div>
        </div>

        <div style={{
          background: 'rgba(255, 183, 3, 0.08)',
          border: '1px solid rgba(255, 183, 3, 0.2)',
          borderRadius: '16px',
          padding: '1.2rem',
          textAlign: 'left'
        }}>
          <div style={{ fontSize: '0.85rem', color: '#ffccd5' }}>Top Food Choice</div>
          <div style={{ fontSize: '1.1rem', fontWeight: 600, color: '#ffb703', marginTop: '0.6rem' }}>
            {topFoods.length > 0 ? (
              <span>{topFoods[0][0]} <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>({topFoods[0][1]} votes)</span></span>
            ) : "No choices yet"}
          </div>
        </div>
      </div>

      {/* Responses List */}
      <h3 style={{ textAlign: 'left', marginBottom: '1rem', color: '#ffccd5' }}>
        Acceptance Log ({responses.length})
      </h3>

      {loading ? (
        <div style={{ padding: '4rem', textAlign: 'center', color: '#a39eb2' }}>
          <RefreshCw size={24} style={{ animation: 'spin 2s linear infinite', marginBottom: '1rem' }} />
          <div>Retrieving date entries...</div>
        </div>
      ) : error ? (
        <div style={{ padding: '3rem', textAlign: 'center', color: '#ff4d6d' }}>
          ⚠️ {error}
        </div>
      ) : (
        <div className="dashboard-grid">
          {responses.length === 0 ? (
            <div className="empty-state">
              <Star size={32} style={{ color: '#a39eb2', marginBottom: '0.8rem', opacity: 0.5 }} />
              <div>No responses have been submitted yet.</div>
              <div style={{ fontSize: '0.85rem', marginTop: '0.4rem' }}>
                When she accepts the invitation, her details will appear here instantly.
              </div>
            </div>
          ) : (
            responses.map((response) => (
              <div key={response._id} className="response-card">
                <div className="response-card-header">
                  <div>
                    <div className="card-title">{response.inviteeName}</div>
                    <div className="card-date">Received: {formatAddedTime(response.createdAt)}</div>
                  </div>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(response._id)}
                    title="Delete response"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="card-detail">
                  <Calendar size={15} color="#ff758f" />
                  <span>{formatDate(response.date)}</span>
                </div>

                <div className="card-detail">
                  <Clock size={15} color="#ff758f" />
                  <span>{response.time}</span>
                </div>

                {response.notes && (
                  <div style={{
                    marginTop: '0.8rem',
                    padding: '0.6rem',
                    background: 'rgba(0,0,0,0.2)',
                    borderRadius: '8px',
                    fontSize: '0.9rem',
                    fontStyle: 'italic',
                    color: '#ffccd5',
                    borderLeft: '2px solid var(--color-rose)'
                  }}>
                    "{response.notes}"
                  </div>
                )}

                {response.foodPreferences && response.foodPreferences.length > 0 && (
                  <div className="tag-list">
                    {response.foodPreferences.map((food, idx) => (
                      <span key={idx} className="tag">{food}</span>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
