require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));

// Fix Bug 1: Add app.use(express.json()) before your routes.
app.use(express.json());

app.post('/api/tasks', (req, res) => {
  const newTask = { id: 1, title: req.body.title, done: false };
  res.status(201).json(newTask);
});

app.get('/api/tasks/:id', (req, res, next) => {
  try {
    // Fix Bug 2: Change req.query.id to req.params.id.
    const taskId = req.params.id;

    if (taskId === '1') {
      res.status(200).json({ id: 1, title: "Write tests", done: false });
    } else {
      // Fix Bug 3: Wrap the route in a try/catch block and call next(err).
      throw new Error("Task not found");
    }
  } catch (err) {
    next(err);
  }
});

app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

module.exports = app;