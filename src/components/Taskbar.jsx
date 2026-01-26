import React, { useEffect, useState, useRef } from 'react';

function formatIST() {
  return new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kolkata'
  });
}

export default function Taskbar({ started, onStart, onNewChat, onOpenFloatingChat, onSpeakerClick }) {
  const [clock, setClock] = useState(formatIST());
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => {
      setClock(formatIST());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownOpen]);

  const dropdownItems = [
    { id: 'new-chat', label: 'New Chat', icon: '📝' },
    { id: 'open-chat', label: 'Open Chat', icon: '📂' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
    { id: 'help', label: 'Help', icon: '❓' },
    { id: 'about', label: 'About', icon: 'ℹ️' },
    { id: 'preferences', label: 'Preferences', icon: '🔧' },
    { id: 'history', label: 'History', icon: '📜' },
    { id: 'export', label: 'Export', icon: '💾' },
    { id: 'import', label: 'Import', icon: '📥' },
    { id: 'clear', label: 'Clear Data', icon: '🗑️' }
  ];

  return (
    <div className="taskbar">
      <button className={`start-button ${started ? 'start-active' : ''}`} onClick={onStart}>
        <span className="start-flag">🪟</span>
        <span className="start-text">Start</span>
      </button>
      {started ? (
        <div className="taskbar-app-dropdown" ref={dropdownRef}>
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
                <div 
                  key={item.id} 
                  className="taskbar-app-menu-item"
                  onClick={() => {
                    setDropdownOpen(false);
                    // Handle item click actions here if needed
                  }}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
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
      <a href="https://interactdevelopments.me" target="_blank" rel="noopener noreferrer" className="taskbar-center-text">
        Interact Developments Inc.
      </a>
      <div className="taskbar-spacer" />
      <div className="taskbar-tray">
        <button 
          className="tray-icon-button"
          onClick={() => onSpeakerClick && onSpeakerClick()}
          title="Speaker"
          aria-label="Speaker"
        >
          🔊
        </button>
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
