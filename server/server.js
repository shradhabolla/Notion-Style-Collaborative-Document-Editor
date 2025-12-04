/**
 * Simple Yjs WebSocket server wrapper
 * Uses the official y-websocket setupWSConnection helper to handle Yjs docs.
 * Run: npm install && npm start
 */
const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const cors = require('cors');
const { setupWSConnection } = require('y-websocket/bin/utils');

const PORT = process.env.PORT || 1234;
const app = express();
app.use(cors());
app.get('/', (req, res) => res.json({ ok: true, msg: "Yjs websocket server running" }));

const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

wss.on('connection', (conn, req) => {
  // the setupWSConnection will manage Yjs docs and messages
  setupWSConnection(conn, req, { gc: true });
});

server.listen(PORT, () => {
  console.log(`Yjs websocket server listening on http://localhost:${PORT}`);
});