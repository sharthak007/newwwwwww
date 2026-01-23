import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-title">About Us</div>
        <div className="footer-body">
          Interact is a Windows-style coding chatbot UI built to help people learn, debug, and build
          projects faster. 
        </div>
        <div className="footer-meta">© {new Date().getFullYear()} Interact</div>
      </div>
    </footer>
  );
}

