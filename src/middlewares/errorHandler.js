// src/middlewares/errorHandler.js
// Global error handler - Prevents server crashes

const ApiError = require('../utils/ApiError');

const errorHandler = (err, req, res, next) => {
  console.error('🔥 Error:', err);

  if (!(err instanceof ApiError)) {
    err = new ApiError(500, 'Internal Server Error');
  }

  res.status(err.statusCode).json({
    success: false,
    message: err.message,
    errors: err.errors || [],
  });
};

module.exports = errorHandler;
