
const express = require('express');
const router = express.Router();
const tasks = require('../data/tasks');

const validPriorities = ['low', 'medium', 'high'];

// GET all tasks
router.get('/', (req, res) => {
    res.json(tasks);
});

// POST create a task
router.post('/', (req, res) => {
    const { title, description = '', priority = 'medium' } = req.body;

    if (typeof title !== 'string' || !title.trim()) {
        return res.status(400).json({ message: 'Title is required' });
    }

    if (typeof description !== 'string') {
        return res.status(400).json({ message: 'Description must be text' });
    }

    if (!validPriorities.includes(priority)) {
        return res.status(400).json({ message: 'Invalid priority' });
    }

    const newTask = {
        id: Date.now() + Math.random(),
        title: title.trim(),
        description: description.trim(),
        completed: false,
        createdAt: new Date(),
        priority
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
});

// PUT update a task
router.put('/:id', (req, res) => {
    const task = tasks.find(t => t.id === Number(req.params.id));

    if (!task) {
        return res.status(404).json({ message: 'Task not found' });
    }

    const { title, description = '', priority = 'medium' } = req.body;

    if (typeof title !== 'string' || !title.trim()) {
        return res.status(400).json({ message: 'Title is required' });
    }

    if (typeof description !== 'string') {
        return res.status(400).json({ message: 'Description must be text' });
    }

    if (!validPriorities.includes(priority)) {
        return res.status(400).json({ message: 'Invalid priority' });
    }

    task.title = title.trim();
    task.description = description.trim();
    task.priority = priority;

    res.json(task);
});

// PATCH toggle completion
router.patch('/:id/toggle', (req, res) => {
    const task = tasks.find(t => t.id === Number(req.params.id));

    if (!task) {
        return res.status(404).json({ message: 'Task not found' });
    }

    task.completed = !task.completed;

    res.json(task);
});

// DELETE a task
router.delete('/:id', (req, res) => {
    const index = tasks.findIndex(t => t.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: 'Task not found' });
    }

    const deletedTask = tasks.splice(index, 1);

    res.json(deletedTask[0]);
});

module.exports = router;
