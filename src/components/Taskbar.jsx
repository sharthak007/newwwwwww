import React, { useEffect, useState } from 'react';

function formatIST() {
  return new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kolkata'
  });
}

export default function Taskbar({ started, onStart, onNewChat, onOpenFloatingChat }) {
  const [clock, setClock] = useState(formatIST());
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setClock(formatIST());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const dropdownItems = ['hey', 'heyy', 'heyyy', 'heyyyy'];

  return (
    <div className="taskbar">
      <button className={`start-button ${started ? 'start-active' : ''}`} onClick={onStart}>
        <span className="start-flag">🪟</span>
        <span className="start-text">Start</span>
      </button>
      {started ? (
        <div className="taskbar-app-dropdown" onMouseLeave={() => setDropdownOpen(false)}>
          <button 
            className="taskbar-app"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <span className="taskbar-app-icon">💻</span>
            <span className="taskbar-app-text">Interact</span>
            <span className={`taskbar-app-arrow ${dropdownOpen ? 'open' : ''}`}>▼</span>
          </button>
          {dropdownOpen && (
            <div className="taskbar-app-menu">
              {dropdownItems.map((item) => (
                <div key={item} className="taskbar-app-menu-item">
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="taskbar-app-dropdown taskbar-app-hidden">
          <div className="taskbar-app taskbar-app-placeholder">
            <span className="taskbar-app-icon">💻</span>
            <span className="taskbar-app-text">Interact</span>
          </div>
        </div>
      )}
      <div className="taskbar-spacer" />
      <div className="taskbar-tray">
        {/* Interact "I" Button */}
        <a
          href="https://interactdevelopments.me"
          target="_blank"
          rel="noopener noreferrer"
          className="interact-info-button"
          title="Interact"
          aria-label="Interact"
        >
          I
        </a>
        <span className="tray-icon">🔊</span>
        <span className="tray-icon">💻</span>
        <div className="tray-clock-wrap">
          {started && (
            <img
              src="https://media.tenor.com/pXmDXN3pwPwAAAAi/esiledoodles-esiledoodles-cora.gif"
              alt="gif"
              className="tray-gif"
              onClick={(e) => {
                onOpenFloatingChat && onOpenFloatingChat(e.clientX - 150, e.clientY - 250);
              }}
              style={{ pointerEvents: 'auto', cursor: 'pointer' }}
            />
          )}
          <span className="tray-clock">{clock}</span>
        </div>
      </div>
    </div>
  );
}
