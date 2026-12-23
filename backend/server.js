
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const connectDB = require('./config/db');

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Welcome route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to VoltGo Backend API!',
    version: '1.0.0',
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'VoltGo backend is running successfully!',
    status: 'healthy',
  });
});

const PORT = process.env.PORT || 5000;

// Connect database before starting server
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`VoltGo Backend running on port ${PORT}`);
  });
};

startServer();
