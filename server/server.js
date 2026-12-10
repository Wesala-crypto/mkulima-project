
// Load environment variables
require('dotenv').config();

// Import dependencies
const express = require('express');
const cors = require('cors');
const connectDB = require('./db');

// Import authentication routes
const authRoutes = require('./routes/authRoutes');

// Import product post routes
const postRoutes = require('./routes/postRoutes');

// Initialize Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Authentication routes
app.use('/api/auth', authRoutes);

// Product post routes
app.use('/api/posts', postRoutes);

// Test endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Mkulima API is running successfully! 🌱'
  });
});

// Start server after database connection
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Mkulima server running on port ${PORT}`);
    });

  } catch (error) {
    console.error('Server startup failed:', error.message);
    process.exit(1);
  }
};

// Start the application
startServer();
