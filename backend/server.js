
/**
 * Server Entry Point for BugTrack
 */

// Load environment variables
require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');

const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// Port configuration: prefer .env value, default to 5001
const PORT = process.env.PORT || 5001;

// Root route
app.get('/', (req, res) => {
  res.send('BugTrack MERN App running!');
});

// Health-check route
app.get('/health-check', (req, res) => {
  res.send('OK');
});

// Issue routes
app.use('/api/issues', require('./routes/issueRoutes'));

// Connect to MongoDB before starting the server
const startServer = async () => {
  try {
    await connectDB();

    console.log('Database connected successfully.');

    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to connect to MongoDB:', error.message);
    process.exit(1);
  }
};

startServer();

module.exports = app;
