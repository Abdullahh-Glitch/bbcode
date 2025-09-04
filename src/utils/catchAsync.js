// src/utils/catchAsync.js
// Wrapper for async controllers to forward errors to global error handler

module.exports = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
