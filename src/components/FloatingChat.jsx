import React, { useState, useRef, useEffect } from 'react';

export default function FloatingChat({ id, onClose, initialX, initialY }) {
  const [position, setPosition] = useState({ x: initialX, y: initialY });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Hello! How can I help you today?'
    }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleMouseDown = (e) => {
    if (e.target.closest('.floating-chat-header')) {
      setIsDragging(true);
      setDragOffset({
        x: e.clientX - position.x,
        y: e.clientY - position.y
      });
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragOffset.x,
        y: e.clientY - dragOffset.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragOffset]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', text: input },
      {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: 'Thanks for reaching out! How else can I assist?'
      }
    ]);
    setInput('');
  };

  return (
    <div
      className="floating-chat"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`
      }}
      onMouseDown={handleMouseDown}
    >
      <div className="floating-chat-header">
        <span className="floating-chat-title">Chat</span>
        <button className="floating-chat-close" onClick={() => onClose(id)}>
          ✕
        </button>
      </div>
      <div className="floating-chat-messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`floating-chat-message ${msg.role}`}>
            <div className="floating-chat-message-content">
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <form className="floating-chat-input-form" onSubmit={handleSendMessage}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          className="floating-chat-input"
          onMouseDown={(e) => e.stopPropagation()}
        />
        <button type="submit" className="floating-chat-send-btn">
          Send
        </button>
      </form>
    </div>
  );
}
