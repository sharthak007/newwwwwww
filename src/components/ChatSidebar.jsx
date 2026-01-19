import React, { useMemo, useState } from 'react';

export default function ChatSidebar({
  open,
  started = false,
  user,
  chats,
  activeChatId,
  onNewChat,
  onSelectChat,
  onRenameChat,
  onDeleteChat,
  onToggle,
  onSignUp,
  onLogIn,
  onLogOut
}) {
  const [editingId, setEditingId] = useState(null);
  const [draftTitle, setDraftTitle] = useState('');
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');

  const canAuth = useMemo(() => {
    if (authMode === 'signup') {
      return authEmail.trim() && authPassword.trim() && authName.trim();
    }
    return authEmail.trim() && authPassword.trim();
  }, [authMode, authEmail, authPassword, authName]);

  const startEdit = (chat) => {
    setEditingId(chat.id);
    setDraftTitle(chat.title);
  };

  const commitEdit = () => {
    if (editingId) {
      onRenameChat(editingId, draftTitle.trim() || 'Untitled chat');
      setEditingId(null);
      setDraftTitle('');
    }
  };

  const submitAuth = async (e) => {
    e.preventDefault();
    setAuthError('');
    if (!canAuth) return;
    setAuthBusy(true);
    try {
      const res =
        authMode === 'signup'
          ? await onSignUp({ name: authName, email: authEmail, password: authPassword })
          : await onLogIn({ email: authEmail, password: authPassword });
      if (!res?.ok) {
        setAuthError(res?.error || 'Something went wrong.');
      } else {
        setAuthName('');
        setAuthEmail('');
        setAuthPassword('');
        setAuthError('');
      }
    } finally {
      setAuthBusy(false);
    }
  };

  return (
    <aside className={`sidebar ${open ? 'sidebar-open' : 'sidebar-closed'}`}>
      <div className="sidebar-header">
        <button className="sidebar-toggle" onClick={onToggle}>
          {open ? '⏴' : '⏵'}
        </button>
        {open && (
          <span className="sidebar-title">
            {started ? 'Recent chats' : user ? 'Profile' : 'Sign in'}
          </span>
        )}
      </div>

      {open &&
        (started ? (
          <>
            <button className="btn primary new-chat-btn" onClick={onNewChat}>
              + New chat
            </button>
            <div className="chat-list">
              {chats.map((chat) => {
                const isActive = chat.id === activeChatId;
                const isEditing = chat.id === editingId;
                return (
                  <div
                    key={chat.id}
                    className={`chat-list-item ${isActive ? 'active' : ''}`}
                    onClick={() => onSelectChat(chat.id)}
                  >
                    {isEditing ? (
                      <input
                        className="chat-title-input"
                        value={draftTitle}
                        autoFocus
                        onChange={(e) => setDraftTitle(e.target.value)}
                        onBlur={commitEdit}
                        onKeyDown={(e) => e.key === 'Enter' && commitEdit()}
                      />
                    ) : (
                      <span className="chat-title">{chat.title}</span>
                    )}
                    <div className="chat-item-actions" onClick={(e) => e.stopPropagation()}>
                      <button className="icon-btn-xs" title="Rename" onClick={() => startEdit(chat)}>
                        ✏️
                      </button>
                      <button
                        className="icon-btn-xs"
                        title="Delete"
                        onClick={() => onDeleteChat(chat.id)}
                      >
                        ✖
                      </button>
                    </div>
                  </div>
                );
              })}
              {chats.length === 0 && (
                <div className="chat-list-empty">No chats yet. Click &quot;New chat&quot; to start.</div>
              )}
            </div>
          </>
        ) : (
          <div className="auth-panel">
            {user ? (
              <>
                <div className="profile-card">
                  <div className="profile-avatar">{user.name?.slice(0, 1)?.toUpperCase() || 'U'}</div>
                  <div className="profile-meta">
                    <div className="profile-name">{user.name}</div>
                    <div className="profile-email">{user.email}</div>
                  </div>
                </div>
                <button className="btn auth-btn secondary" onClick={onLogOut}>
                  Log out
                </button>
                <div className="auth-note">Click Start to begin chatting.</div>
              </>
            ) : (
              <>
                <div className="auth-switch">
                  <button
                    className={`auth-tab ${authMode === 'login' ? 'active' : ''}`}
                    onClick={() => setAuthMode('login')}
                    type="button"
                  >
                    Log in
                  </button>
                  <button
                    className={`auth-tab ${authMode === 'signup' ? 'active' : ''}`}
                    onClick={() => setAuthMode('signup')}
                    type="button"
                  >
                    Sign up
                  </button>
                </div>

                <form className="auth-form" onSubmit={submitAuth}>
                  {authMode === 'signup' && (
                    <label className="auth-field">
                      <span>Name</span>
                      <input
                        value={authName}
                        onChange={(e) => setAuthName(e.target.value)}
                        placeholder="Your name"
                      />
                    </label>
                  )}
                  <label className="auth-field">
                    <span>Email</span>
                    <input
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      placeholder="you@example.com"
                      type="email"
                      autoComplete="email"
                    />
                  </label>
                  <label className="auth-field">
                    <span>Password</span>
                    <input
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      placeholder="••••••••"
                      type="password"
                      autoComplete={authMode === 'signup' ? 'new-password' : 'current-password'}
                    />
                  </label>

                  {authError && <div className="auth-error">{authError}</div>}

                  <button className="btn primary auth-btn" disabled={!canAuth || authBusy}>
                    {authMode === 'signup' ? 'Create account' : 'Log in'}
                  </button>
                </form>
                <div className="auth-note">Click Start to begin chatting.</div>
              </>
            )}
          </div>
        ))}
    </aside>
  );
}

