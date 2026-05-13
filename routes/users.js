const express = require('express');
const router = express.Router();

// Mock database - replace with real DB later
let users = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
  { id: 3, name: 'Alice Johnson', email: 'alice@example.com' },
  { id: 4, name: 'Bob Wilson', email: 'bob@example.com' },
  { id: 5, name: 'Carol Davis', email: 'carol@example.com' },

];

let nextId = 6;

// GET all users
router.get('/', (req, res) => {
  res.status(200).json(users);
});

// GET user by ID
router.get('/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.status(200).json(user);
});

// CREATE new user
router.post('/', (req, res) => {
  const { name, email } = req.body;

  // Validation
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  const newUser = {
    id: nextId++,
    name,
    email,
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

// UPDATE user by ID
router.put('/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  const { name, email } = req.body;
  if (name) user.name = name;
  if (email) user.email = email;

  res.status(200).json(user);
});

// DELETE user by ID
router.delete('/:id', (req, res) => {
  const userIndex = users.findIndex(u => u.id === parseInt(req.params.id));
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found' });
  }

  const deletedUser = users.splice(userIndex, 1);
  res.status(200).json({ message: 'User deleted', user: deletedUser[0] });
});

module.exports = router;
