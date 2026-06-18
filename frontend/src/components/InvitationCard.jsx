import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Heart } from 'lucide-react';
import dinnerImage from '../assets/dinner_invite.png';

const teasePhrases = [
  "No 😢",
  "Are you sure? 🤔",
  "Really? 💔",
  "Think again! 🧐",
  "Please? 🙏",
  "No way! 🙅‍♀️",
  "Option locked! 🔒",
  "Access Denied 🚫",
  "Try again! 😜",
  "Still no? 🥺",
  "Nice try! 😹",
  "Not allowed! ❌",
  "Click YES instead! 👉",
  "You can't catch me! 🏃‍♀️"
];

const InvitationCard = ({ onAccept }) => {
  const [noText, setNoText] = useState("No");
  const [noBtnStyle, setNoBtnStyle] = useState({});
  const [isMoving, setIsMoving] = useState(false);
  const [invitee, setInvitee] = useState("Special Someone");
  const btnRef = useRef(null);
  const lastTextChange = useRef(0);

  useEffect(() => {
    // Parse invitee name from query parameter
    const params = new URLSearchParams(window.location.search);
    const name = params.get('name');
    if (name) {
      setInvitee(decodeURIComponent(name));
    }
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!btnRef.current) return;

      const btn = btnRef.current;
      const rect = btn.getBoundingClientRect();

      // Find center coordinates of the button
      const btnCenterX = rect.left + rect.width / 2;
      const btnCenterY = rect.top + rect.height / 2;

      // Mouse positions
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      // Calculate distance between cursor and button center
      const distance = Math.hypot(btnCenterX - mouseX, btnCenterY - mouseY);
      
      // Evasion threshold (pixels)
      const threshold = 130;

      if (distance < threshold) {
        // Calculate vector angle from mouse to button center
        const angle = Math.atan2(btnCenterY - mouseY, btnCenterX - mouseX);
        
        // Push the button away in that direction
        const pushDistance = threshold - distance + 80;
        
        let targetX = btnCenterX + Math.cos(angle) * pushDistance - rect.width / 2;
        let targetY = btnCenterY + Math.sin(angle) * pushDistance - rect.height / 2;

        // Viewport boundaries with a safety margin
        const margin = 30;
        const minX = margin;
        const minY = margin;
        const maxX = window.innerWidth - rect.width - margin;
        const maxY = window.innerHeight - rect.height - margin;

        // Evasion rebound (if hitting screen boundaries, bounce inwards)
        if (targetX < minX) targetX = minX + 50 + Math.random() * 50;
        if (targetX > maxX) targetX = maxX - 50 - Math.random() * 50;
        if (targetY < minY) targetY = minY + 50 + Math.random() * 50;
        if (targetY > maxY) targetY = maxY - 50 - Math.random() * 50;

        setNoBtnStyle({
          position: 'fixed',
          left: `${targetX}px`,
          top: `${targetY}px`,
          transition: 'left 0.12s ease-out, top 0.12s ease-out'
        });

        setIsMoving(true);

        // Throttle teasing phrases updates
        const now = Date.now();
        if (now - lastTextChange.current > 800) {
          const randomIndex = Math.floor(Math.random() * teasePhrases.length);
          setNoText(teasePhrases[randomIndex]);
          lastTextChange.current = now;
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const handleTouchStart = (e) => {
    // For touch devices, jump to random coordinate
    if (e.cancelable) e.preventDefault();
    if (!btnRef.current) return;

    const btn = btnRef.current;
    const rect = btn.getBoundingClientRect();

    const margin = 100;
    const maxX = window.innerWidth - rect.width - margin;
    const maxY = window.innerHeight - rect.height - margin;

    const targetX = margin + Math.random() * (maxX - margin);
    const targetY = margin + Math.random() * (maxY - margin);

    setNoBtnStyle({
      position: 'fixed',
      left: `${targetX}px`,
      top: `${targetY}px`
    });

    setIsMoving(true);

    const randomIndex = Math.floor(Math.random() * teasePhrases.length);
    setNoText(teasePhrases[randomIndex]);
  };

  const buttonElement = (
    <button
      ref={btnRef}
      className={`btn btn-no ${isMoving ? 'moving' : ''}`}
      style={noBtnStyle}
      onTouchStart={handleTouchStart}
      onClick={(e) => {
        // Safe fallback if they managed to click it
        handleTouchStart(e);
      }}
    >
      {noText}
    </button>
  );

  return (
    <div className="invite-container">
      <div style={{ marginBottom: '1.5rem' }}>
        <img
          src={dinnerImage}
          alt="Romantic dinner invitation illustration"
          style={{
            width: '100%',
            maxWidth: '280px',
            borderRadius: '16px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
            border: '2px solid rgba(255,255,255,0.1)'
          }}
        />
      </div>

      <h1>Hey, {invitee}! ✨</h1>
      <p className="subtitle">
        I have a very important question for you... <br />
        <strong>Would you go out on a dinner date with me? 🌹</strong>
      </p>

      <div className="btn-group">
        <button className="btn btn-yes" onClick={onAccept}>
          <Heart size={18} fill="currentColor" /> Yes!
        </button>
        {isMoving ? createPortal(buttonElement, document.body) : buttonElement}
      </div>
    </div>
  );
};

export default InvitationCard;

