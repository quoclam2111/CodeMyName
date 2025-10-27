const express = require('express');
const { v4: uuidv4 } = require('uuid');
const router = express.Router();
let users = [];

const validateUser = require('../middlewares/validation').validateUser;

// GET all
router.get('/', (req, res) => {
  res.json(users);
});

// GET by id
router.get('/:id', (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) return res.status(404).json({ message: 'Not found' });
  res.json(user);
});

// POST
router.post('/', validateUser, (req, res) => {
  const newUser = {
    id: uuidv4(),
    name: req.body.name,
    phone: req.body.phone,
    email: req.body.email
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

// PUT
router.put('/:id', (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) return res.status(404).json({ message: 'Not found' });

  Object.assign(user, req.body);
  res.json(user);
});

// DELETE
router.delete('/:id', (req, res) => {
  users = users.filter(u => u.id !== req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
