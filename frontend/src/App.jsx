import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import FloatingHearts from './components/FloatingHearts';
import InvitationCard from './components/InvitationCard';
import ResponseForm from './components/ResponseForm';
import SuccessView from './components/SuccessView';
import Dashboard from './components/Dashboard';

function App() {
  const [view, setView] = useState('invite'); // invite, form, success, admin
  const [responseData, setResponseData] = useState(null);

  const triggerConfetti = () => {
    // Standard quick burst
    confetti({
      particleCount: 150,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#ff4d6d', '#ff758f', '#ffb703', '#ffffff', '#ffccd5']
    });

    // Sustained celebration side-bursts
    const duration = 2.5 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff4d6d', '#ffccd5', '#ffb703']
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff4d6d', '#ffccd5', '#ffb703']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  const handleAcceptInvite = () => {
    triggerConfetti();
    setView('form');
  };

  const handleFormSubmit = (data) => {
    setResponseData(data);
    setView('success');
    triggerConfetti();
  };

  return (
    <>
      {/* Background Floating Hearts */}
      <FloatingHearts />

      {/* Discreet Navigation Bar */}
      <nav className="top-nav">
        {view !== 'admin' ? (
          <button 
            onClick={() => setView('admin')} 
            className="nav-link"
            style={{ background: 'transparent', cursor: 'pointer', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)' }}
          >
            Dashboard
          </button>
        ) : null}
      </nav>

      {/* Main Container */}
      <main style={{ position: 'relative', zIndex: 10, width: '100%', display: 'flex', justifyContent: 'center' }}>
        {view === 'invite' && (
          <InvitationCard onAccept={handleAcceptInvite} />
        )}
        
        {view === 'form' && (
          <ResponseForm onSubmitSuccess={handleFormSubmit} />
        )}

        {view === 'success' && (
          <SuccessView responseData={responseData} />
        )}

        {view === 'admin' && (
          <Dashboard onBack={() => setView('invite')} />
        )}
      </main>
    </>
  );
}

export default App;
