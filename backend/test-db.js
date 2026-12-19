console.log('TEST FILE STARTED');

require('dotenv').config();
const mongoose = require('mongoose');

async function testConnection() {
  console.log('PORT:', process.env.PORT);
  console.log('MONGO_URI loaded:', Boolean(process.env.MONGO_URI));
  console.log('Testing MongoDB connection...');

  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000
    });

    console.log('SUCCESS: MongoDB connected!');
  } catch (error) {
    console.log('CONNECTION ERROR:', error.message);
  } finally {
    await mongoose.disconnect().catch(() => {});
    process.exit(0);
  }
}

testConnection();
