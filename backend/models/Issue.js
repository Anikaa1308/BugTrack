/**
 * Issue Model - BugTrack MERN Application
 * 
 * This Mongoose model defines the structure for an Issue document in MongoDB.
 * It includes validation rules, default values, and automatic timestamps.
 */

// Import Mongoose to define schemas and models
const mongoose = require('mongoose');

// Create the Issue schema
const issueSchema = new mongoose.Schema(
  {
    // Title of the issue.
    // - type String
    // - required: every issue must have a title
    // - trim: removes leading/trailing whitespace before saving
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },

    // Description of the issue.
    // - type String
    // - required: every issue must have a description
    // - trim: removes leading/trailing whitespace before saving
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },

    // Priority level of the issue.
    // - type String
    // - enum: restricts the value to one of Low, Medium, or High
    // - default: set to Medium if no priority is provided
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      default: 'Medium',
    },

    // Category of the issue.
    // - type String
    // - enum: restricts the value to one of Bug, Feature, or Improvement
    // - default: set to Bug if no category is provided
    category: {
      type: String,
      enum: ['Bug', 'Feature', 'Improvement'],
      default: 'Bug',
    },

    // Current status of the issue.
    // - type String
    // - enum: restricts the value to one of Open, In Progress, or Resolved
    // - default: set to Open if no status is provided
    status: {
      type: String,
      enum: ['Open', 'In Progress', 'Resolved'],
      default: 'Open',
    },
  },

  // Schema options
  {
    // Automatically adds two fields to every document:
    // createdAt: when the issue was first created
    // updatedAt: when the issue was last modified
    timestamps: true,
  }
);

// Create and export the Issue model using CommonJS syntax
// This allows other files to require this model via:
// const Issue = require('./models/Issue');
module.exports = mongoose.model('Issue', issueSchema);