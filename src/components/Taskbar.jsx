import React, { useEffect, useState } from 'react';

function formatIST() {
  return new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kolkata'
  });
}

export default function Taskbar({ started, onStart }) {
  const [clock, setClock] = useState(formatIST());

  useEffect(() => {
    const id = setInterval(() => {
      setClock(formatIST());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="taskbar">
      <button className={`start-button ${started ? 'start-active' : ''}`} onClick={onStart}>
        <span className="start-flag">🪟</span>
        <span className="start-text">Start</span>
      </button>
      <div className="taskbar-app">
        <span className="taskbar-app-icon">💻</span>
        <span className="taskbar-app-text">Interact</span>
      </div>
      <div className="taskbar-spacer" />
      <div className="taskbar-tray">
        <span className="tray-icon">🔊</span>
        <span className="tray-icon">💻</span>
        <span className="tray-clock">{clock}</span>
      </div>
    </div>
  );
}

