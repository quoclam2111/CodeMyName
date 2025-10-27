const express = require('express');
const router = express.Router();
let todos = []; // dữ liệu tạm
let nextId = 1;

const validateTodo = require('../middlewares/validation').validateTodo;

// GET all
router.get('/', (req, res) => {
  res.json(todos);
});

// GET by id
router.get('/:id', (req, res) => {
  const todo = todos.find(t => t.id == req.params.id);
  if (!todo) return res.status(404).json({ message: 'Not found' });
  res.json(todo);
});

// POST (có validation)
router.post('/', validateTodo, (req, res) => {
  const newTodo = {
    id: nextId++,
    task: req.body.task,
    description: req.body.description || '',
    dueDate: req.body.dueDate,
    status: req.body.status || false
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// PUT
router.put('/:id', (req, res) => {
  const todo = todos.find(t => t.id == req.params.id);
  if (!todo) return res.status(404).json({ message: 'Not found' });

  Object.assign(todo, req.body);
  res.json(todo);
});

// DELETE
router.delete('/:id', (req, res) => {
  todos = todos.filter(t => t.id != req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
