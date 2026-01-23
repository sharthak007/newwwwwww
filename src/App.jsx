import React, { useEffect, useMemo, useState } from 'react';
import ChatSidebar from './components/ChatSidebar.jsx';
import ChatWindow from './components/ChatWindow.jsx';
import Taskbar from './components/Taskbar.jsx';
import Footer from './components/Footer.jsx';
import FloatingChat from './components/FloatingChat.jsx';
import { clearSession, getCurrentUser, logIn, signUp } from './utils/auth.js';

const createStarterChat = () => ({
  id: 'interact',
  title: 'Interact',
  messages: [
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Welcome to Interact. Click Start to begin chatting about your code.'
    }
  ]
});

export default function App() {
  const [started, setStarted] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [user, setUser] = useState(null);
  const [accountOpen, setAccountOpen] = useState(false);
  const [navbarHidden, setNavbarHidden] = useState(false);
  const [floatingChats, setFloatingChats] = useState([]);

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  // Show navbar on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (navbarHidden) {
        setNavbarHidden(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navbarHidden]);

  // Ensure we always have a chat once the experience is started.
  useEffect(() => {
    if (started && chats.length === 0) {
      const starter = createStarterChat();
      setChats([starter]);
      setActiveChatId(starter.id);
    }
  }, [started, chats.length]);

  const activeChat = useMemo(
    () => chats.find((c) => c.id === activeChatId) ?? chats[0] ?? createStarterChat(),
    [chats, activeChatId]
  );

  const handleStart = () => {
    if (!started) {
      setStarted(true);
      setNavbarHidden(true);
    }
    if (chats.length === 0) {
      const starter = createStarterChat();
      setChats([starter]);
      setActiveChatId(starter.id);
    }
  };

  const handleNewChat = (opts) => {
    if (!started) {
      handleStart();
      // continue to create chat once started
    }
    const id = String(Date.now());
    const newChat = {
      id,
      title: 'New Interact chat',
      messages: []
    };

    if (opts && opts.image) {
      newChat.messages.push({ id: `u-img-${id}`, role: 'user', text: 'Shared an image', image: opts.image });
      newChat.title = 'Image Chat';
    }

    if (newChat.messages.length === 0) {
      newChat.messages.push({
        id: `sys-${id}`,
        role: 'assistant',
        text: 'Describe your coding problem or idea, and I’ll help step-by-step.'
      });
    }

    setChats((prev) => [newChat, ...prev]);
    setActiveChatId(id);
    setSidebarOpen(true);
  };

  const handleSelectChat = (id) => setActiveChatId(id);

  const handleSendMessage = (text) => {
    if (!text.trim()) return;
    if (!started) {
      handleStart();
    }
    let nextActiveId = activeChatId;
    setChats((prev) => {
      const base = prev.length ? prev : [createStarterChat()];
      if (!nextActiveId) {
        nextActiveId = base[0].id;
      }

      return base.map((chat) =>
        chat.id === (nextActiveId ?? chat.id)
          ? {
              ...chat,
              messages: [
                ...chat.messages,
                { id: `u-${Date.now()}`, role: 'user', text },
                {
                  id: `a-${Date.now()}`,
                  role: 'assistant',
                  text:
                    'This is a demo front-end only. In a real app, this is where your AI coding assistant reply would appear.'
                }
              ]
            }
          : chat
      );
    });
    if (nextActiveId && activeChatId !== nextActiveId) {
      setActiveChatId(nextActiveId);
    }
  };

  const handleRenameChat = (id, title) => {
    setChats((prev) => prev.map((c) => (c.id === id ? { ...c, title } : c)));
  };

  const handleDeleteChat = (id) => {
    setChats((prev) => prev.filter((c) => c.id !== id));
    if (id === activeChatId && chats.length > 1) {
      const remaining = chats.filter((c) => c.id !== id);
      setActiveChatId(remaining[0].id);
    }
  };

  const handleOpenFloatingChat = (x, y) => {
    const id = String(Date.now());
    setFloatingChats((prev) => [...prev, { id, x, y }]);
  };

  const handleCloseFloatingChat = (id) => {
    setFloatingChats((prev) => prev.filter((c) => c.id !== id));
  };

  const handleSignUp = ({ name, email, password }) => {
    const res = signUp({ name, email, password });
    if (res.ok) {
      setUser(res.user);
      return { ok: true };
    }
    return { ok: false, error: res.error };
  };

  const handleLogIn = ({ email, password }) => {
    const res = logIn({ email, password });
    if (res.ok) {
      setUser(res.user);
      return { ok: true };
    }
    return { ok: false, error: res.error };
  };

  const handleLogOut = () => {
    clearSession();
    setUser(null);
    setAccountOpen(false);
  };

  return (
    <div className="desktop">
      <div className="desktop-overlay">
        {/* Invisible hover zone to show navbar */}
        <div 
          className="navbar-hover-zone"
          onMouseEnter={() => started && setNavbarHidden(false)}
          onMouseLeave={() => started && setNavbarHidden(true)}
        />
        
        <header 
          className={`top-bar ${navbarHidden && started ? 'hidden' : ''}`}
          onMouseEnter={() => started && setNavbarHidden(false)}
          onMouseLeave={() => started && setNavbarHidden(true)}
        >
          <div className="logo">
            <span className="logo-pill">Interact</span>
            <span className="logo-text">AI</span>
          </div>
          <nav className="top-nav">
            <button className="top-nav-link">Home</button>
            <button className="top-nav-link">Docs</button>
            <button className="top-nav-link">Examples</button>
            <button className="top-nav-link">Contact</button>
          </nav>
          <div className="top-actions">
            <div className="account-wrap">
              <button
                className="icon-btn"
                aria-label="Account"
                onClick={() => setAccountOpen((v) => !v)}
                title={user ? `Profile: ${user.name}` : 'Account'}
              >
                👤
              </button>
              {accountOpen && (
                <div className="account-popover" onMouseLeave={() => setAccountOpen(false)}>
                  {user ? (
                    <>
                      <div className="account-title">Profile</div>
                      <div className="account-row">
                        <span className="account-label">Name</span>
                        <span className="account-value">{user.name}</span>
                      </div>
                      <div className="account-row">
                        <span className="account-label">Email</span>
                        <span className="account-value">{user.email}</span>
                      </div>
                      <button className="btn auth-btn secondary" onClick={handleLogOut}>
                        Log out
                      </button>
                    </>
                  ) : (
                    <div className="account-muted">Not signed in</div>
                  )}
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="workspace">
          <ChatSidebar
            open={sidebarOpen}
            started={started}
            user={user}
            chats={chats}
            activeChatId={activeChat.id}
            onNewChat={handleNewChat}
            onSelectChat={handleSelectChat}
            onRenameChat={handleRenameChat}
            onDeleteChat={handleDeleteChat}
            onToggle={() => setSidebarOpen((v) => !v)}
            onSignUp={handleSignUp}
            onLogIn={handleLogIn}
            onLogOut={handleLogOut}
          />

          <ChatWindow
            chat={activeChat}
            started={started}
            sidebarOpen={sidebarOpen}
            onToggleSidebar={() => setSidebarOpen((v) => !v)}
            onSendMessage={handleSendMessage}
          />
        </div>

        <Taskbar started={started} onStart={handleStart} onOpenFloatingChat={handleOpenFloatingChat} />
        <Footer />

        {/* Floating Chats */}
        {floatingChats.map((chat) => (
          <FloatingChat
            key={chat.id}
            id={chat.id}
            initialX={chat.x}
            initialY={chat.y}
            onClose={handleCloseFloatingChat}
          />
        ))}
      </div>
    </div>
  );
}

