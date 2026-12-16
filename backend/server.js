const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const FRONTEND_DIR = path.join(__dirname, '..');
const DATA_FILE = path.join(__dirname, 'data.json');

app.use(cors());
app.use(express.json({ limit: '15mb' }));

function readData() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      const init = { users: {}, posts: [], messages: {} };
      fs.writeFileSync(DATA_FILE, JSON.stringify(init, null, 2));
      return init;
    }
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  } catch (e) {
    return { users: {}, posts: [], messages: {} };
  }
}

function writeData(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  } catch (e) {}
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', app: 'Social Tree' });
});

app.get('/api/posts', (req, res) => {
  res.json({ posts: readData().posts });
});

app.post('/api/posts', (req, res) => {
  const post = req.body || {};
  if (!post.caption || !post.authorId) {
    return res.status(400).json({ error: 'Caption and authorId are required.' });
  }
  const db = readData();
  db.posts.unshift(post);
  writeData(db);
  res.status(201).json({ post });
});

app.put('/api/users/:uid', (req, res) => {
  const { uid } = req.params;
  const db = readData();
  db.users[uid] = { ...(db.users[uid] || {}), ...(req.body || {}), uid };
  writeData(db);
  res.json({ user: db.users[uid] });
});

app.patch('/api/users/:uid/presence', (req, res) => {
  const { uid } = req.params;
  const { isOnline, lastSeenMs } = req.body || {};
  const db = readData();
  db.users[uid] = { ...(db.users[uid] || {}), uid, isOnline: Boolean(isOnline), lastSeenMs: lastSeenMs || Date.now() };
  writeData(db);
  res.json({ uid, isOnline: Boolean(isOnline), lastSeenMs: db.users[uid].lastSeenMs });
});

app.get('/api/messages/:chatId', (req, res) => {
  res.json({ messages: readData().messages[req.params.chatId] || [] });
});

app.post('/api/messages', (req, res) => {
  const { chatId, ...msg } = req.body || {};
  if (!chatId || (!msg.text && !msg.attachment)) {
    return res.status(400).json({ error: 'chatId and content are required.' });
  }
  const db = readData();
  db.messages[chatId] = db.messages[chatId] || [];
  db.messages[chatId].push(msg);
  writeData(db);
  res.status(201).json({ message: msg });
});

app.use(express.static(FRONTEND_DIR));
app.get('*', (req, res) => {
  res.sendFile(path.join(FRONTEND_DIR, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Social Tree server running at http://localhost:${PORT}`);
});
