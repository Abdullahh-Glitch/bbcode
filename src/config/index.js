// src/config/index.js
// Centralized configuration - Never import process.env directly in other files

require('dotenv').config();

module.exports = {
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 5000,
  mongoURI: process.env.MONGO_URI,
  
};

// jwtSecret: process.env.JWT_SECRET,