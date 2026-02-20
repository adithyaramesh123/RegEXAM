const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/auth');
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  toggleTaskCompletion
} = require('../controllers/taskController');

// All routes require authentication
router.use(requireAuth);

// Get all tasks for logged-in user
router.get('/', getTasks);

// Create a new task
router.post('/', createTask);

// Update a task
router.put('/:taskId', updateTask);

// Delete a task
router.delete('/:taskId', deleteTask);

// Toggle task completion
router.patch('/:taskId/toggle', toggleTaskCompletion);

module.exports = router;
