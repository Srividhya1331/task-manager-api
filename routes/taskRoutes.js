const express = require('express');
const router = express.Router();
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');

// All task routes are protected (require JWT token)
router.use(protect);

router.post('/', createTask);       // Create task
router.get('/', getTasks);          // Get all tasks
router.get('/:id', getTaskById);    // Get single task
router.put('/:id', updateTask);     // Update task
router.delete('/:id', deleteTask);  // Delete task

module.exports = router;
