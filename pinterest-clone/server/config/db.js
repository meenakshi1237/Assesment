const mongoose = require('mongoose');

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    console.error(
      'MongoDB connection error: MONGO_URI is missing. Copy server/.env.example to server/.env and set your connection string.',
    );
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log('MongoDB connected');
  } catch (error) {
    console.log('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;