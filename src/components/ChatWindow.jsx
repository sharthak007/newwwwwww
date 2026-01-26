import React, { useState, useEffect, useRef } from 'react';

export default function ChatWindow({ chat, started, sidebarOpen, onToggleSidebar, onSendMessage }) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [chat]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSendMessage(input);
    setInput('');
  };

  const headingTitle = started ? 'DROP YOUR  QUESTIONS BELOW' : 'WELCOME TO INTERACT';
  const headingSubtitle = started
    ? 'Ask about bugs, code design, or just chat about your project. I’ll respond like a friendly senior dev.'
    : 'Click Start to open the desktop and begin interacting. Sign in on the left if you want to save chats.';

  const formDisabled = !started;

  return (
    <div className="chat-window">
      <div className="chat-window-frame">
        <div className="title-bar">
          <div className="title-bar-left">
            <button className="win-icon-btn" onClick={onToggleSidebar}>
              {sidebarOpen ? '☰' : '☷'}
            </button>
            <span className="title-text">Interact</span>
          </div>
          <div className="title-bar-right">
            <button className="win-control-btn" aria-label="Minimize">
              &#9472;
            </button>
            <button className="win-control-btn" aria-label="Maximize">
              &#9633;
            </button>
            <button className="win-control-btn close" aria-label="Close">
              &#10005;
            </button>
          </div>
        </div>

        <div className="menu-bar">
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
          <span>Actions</span>
          <a href="https://forms.gle/support" target="_blank" rel="noopener noreferrer" className="menu-bar-link">Help</a>
        </div>

        <div className="chat-content-layout">
          <div className="chat-pane">
            <div className="chat-heading">
              <h1 className="chat-title-main">{headingTitle}</h1>
              <p className="chat-subtitle">{headingSubtitle}</p>
            </div>

            <div className="chat-messages">
              {chat.messages.length > 0 &&
                chat.messages.map((m) => (
                  <div
                    key={m.id}
                    className={`message-row ${m.role === 'user' ? 'from-user' : 'from-assistant'}`}
                  >
                    <div className="avatar">
                      {m.role === 'user' ? (
                        <span className="avatar-circle user-avatar">You</span>
                      ) : (
                        <span className="avatar-circle bot-avatar">AI</span>
                      )}
                    </div>
                    <div className="bubble">
                      <div className="bubble-meta">
                        <span className="bubble-author">{m.role === 'user' ? 'You' : 'Interact'}</span>
                      </div>
                              <div className="bubble-text">
                                {m.image ? (
                                  <img src={m.image} alt="shared" className="chat-image" />
                                ) : (
                                  m.text
                                )}
                              </div>
                    </div>
                  </div>
                ))}
              {!started && (
                <div className="welcome-card">
                  <div className="welcome-title">Welcome to Interact</div>
                  <div className="welcome-body">
                    Click Start on the taskbar to open chatting. Sign in on the left if you want to
                    keep your conversations.
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form className="chat-input-row" onSubmit={handleSubmit}>
              <label className="chat-input-label">
                To, your coding coach
                <input
                  className="chat-input-to"
                  value="Describe what you are trying to build or debug"
                  readOnly
                />
              </label>
              <textarea
                className="chat-input-area"
                placeholder="Type your code question here, paste error messages, or ask for an explanation..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={formDisabled}
              />
              <div className="input-actions">
                <button type="submit" className="btn primary" disabled={formDisabled}>
                  Send
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

