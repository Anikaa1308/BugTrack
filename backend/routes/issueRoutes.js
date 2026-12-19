/**
 * Issue Routes - REST API routes for the Issue model.
 *
 * Exposes:
 *   POST   /api/issues      - create a new issue
 *   GET    /api/issues      - list all issues
 *   GET    /api/issues/:id  - get a single issue by ID
 *   PUT    /api/issues/:id  - update an issue
 *   DELETE /api/issues/:id  - delete an issue
 *
 * NOTE: server.js should mount this router at /api/issues:
 *   app.use('/api/issues', require('./routes/issueRoutes'));
 */

const express = require('express');
const mongoose = require('mongoose');
const Issue = require('../models/Issue');

const router = express.Router();

// Check whether a string is a valid MongoDB ObjectId
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

// Extract human-readable messages from a Mongoose ValidationError
const getValidationMessages = (err) =>
  Object.values(err.errors).map((e) => e.message);

// Helper to send a consistent 400 response for bad input/validation
const sendBadRequest = (res, message, errors) => {
  const body = { message };
  if (errors) body.errors = errors;
  return res.status(400).json(body);
};

// Fallback for unexpected errors (prevents unhandled rejections)
const sendServerError = (res, err, context) => {
  console.error(`${context} failed:`, err);
  res.status(500).json({ message: 'Internal server error' });
};

// Fields that clients are allowed to update via PUT /api/issues/:id
const ALLOWED_UPDATE_FIELDS = ['title', 'description', 'priority', 'category', 'status'];

// ---------- Routes ----------

// POST /api/issues - create a new issue
router.post('/', async (req, res) => {
  try {
    const issue = new Issue(req.body);
    await issue.save();
    res.status(201).json(issue);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return sendBadRequest(res, 'Validation failed', getValidationMessages(err));
    }
    return sendServerError(res, err, 'POST /api/issues');
  }
});

// GET /api/issues - retrieve all issues
router.get('/', async (req, res) => {
  try {
    const issues = await Issue.find();
    res.json({ issues });
  } catch (err) {
    return sendServerError(res, err, 'GET /api/issues');
  }
});

// GET /api/issues/:id - retrieve one issue by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return sendBadRequest(res, 'Invalid issue ID');
    }
    const issue = await Issue.findById(id);
    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }
    res.json(issue);
  } catch (err) {
    return sendServerError(res, err, 'GET /api/issues/:id');
  }
});

// PUT /api/issues/:id - update an issue (only allowed fields)
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return sendBadRequest(res, 'Invalid issue ID');
    }
    const issue = await Issue.findById(id);
    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }

    // Pick only the fields that clients may update; ignore _id, __v, timestamps, etc.
    const updates = Object.fromEntries(
      Object.entries(req.body).filter(([key]) => ALLOWED_UPDATE_FIELDS.includes(key))
    );

    Object.assign(issue, updates);

    // save() re-runs schema validation (required fields, enums, etc.)
    await issue.save();

    res.json(issue);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return sendBadRequest(res, 'Validation failed', getValidationMessages(err));
    }
    return sendServerError(res, err, 'PUT /api/issues/:id');
  }
});

// DELETE /api/issues/:id - delete an issue
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return sendBadRequest(res, 'Invalid issue ID');
    }
    const issue = await Issue.findById(id);
    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }
    await issue.deleteOne();
    res.status(204).send();
  } catch (err) {
    return sendServerError(res, err, 'DELETE /api/issues/:id');
  }
});

module.exports = router;