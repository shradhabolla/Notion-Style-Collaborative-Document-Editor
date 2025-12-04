
# Notion-Style Collaborative Document Editor (Yjs + Tiptap)

This is a demo Notion-style collaborative document editor that uses:
- Frontend: React + Tiptap editor
- Real-time collaboration: Yjs + y-websocket
- Backend: y-websocket server (simple wrapper)

## Features
- Rich-text editing (Tiptap StarterKit)
- Real-time collaboration using Yjs
- Awareness (presence) shows other users currently editing the document
- Create a new document or join an existing one using a document id

## Quick start

### 1) Start the WebSocket server
```bash
cd server
npm install
npm start
```
Server listens on port 1234 by default.

### 2) Start the client
```bash
cd client
npm install
npm run dev
```
Open the Vite dev URL (usually http://localhost:5173). Create a new document and open the same document id in another browser tab to see live collaboration.

## Notes
- This is a demo project for learning and portfolios. For production:
  - Use secure hosting for y-websocket (TLS)
  - Add authentication & access control
  - Persist Yjs documents using LevelDB or database persistence (y-websocket supports persistence adapters)
  - Enhance editor with more Tiptap extensions (mentions, tables, images, comments)
