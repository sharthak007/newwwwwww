## Win7-Style Coding Chatbot UI (React)

This is a **front-end only** Windows-style chatbot interface built with React and Vite.  
It imitates the Windows XP/7 desktop look: wallpaper background, fake window chrome, recent-chats sidebar (like ChatGPT/Claude), and a taskbar.

### How to run

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Open the printed `localhost` URL in your browser.

### Wallpaper image

- Place your Windows wallpaper image in the project root as `win7.jpg` (you already have one in this workspace).
- The CSS uses `background-image: url('/win7.jpg')` so Vite will serve it from the root.

### Wiring in a real chatbot

The UI is purely front-end right now.  
To connect a real coding assistant (OpenAI, Claude, etc.), replace the fake assistant response in `App.jsx` inside `handleSendMessage` with an API call and stream or display the result in the same `messages` array.

