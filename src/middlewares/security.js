const helmet = require('helmet');
const hpp = require('hpp');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const xss = require('xss'); // modern library for sanitizing strings

/**
 * Recursively sanitize strings in an object using xss
 */
function sanitizeXSS(obj) {
  if (!obj || typeof obj !== 'object') return;
  for (const key of Object.keys(obj)) {
    if (typeof obj[key] === 'string') {
      obj[key] = xss(obj[key]);
    } else if (typeof obj[key] === 'object') {
      sanitizeXSS(obj[key]);
    }
  }
}

/**
 * Middleware to clean XSS in body & params (not query)
 */
function xssMiddleware(req, res, next) {
  try {
    sanitizeXSS(req.body);
    sanitizeXSS(req.params);
  } catch (err) {
    console.warn('XSS sanitize error:', err);
  }
  next();
}

/**
 * Middleware to prevent MongoDB operator injection (NoSQL Injection)
 * Only sanitizes body & params, skips query to avoid Express 5 issue
 */
function noSqlSanitize(obj) {
  if (!obj || typeof obj !== 'object') return;
  for (const key of Object.keys(obj)) {
    if (key.includes('$') || key.includes('.')) {
      const safeKey = key.replace(/\$/g, '_').replace(/\./g, '_');
      obj[safeKey] = obj[key];
      delete obj[key];
      noSqlSanitize(obj[safeKey]);
    } else if (typeof obj[key] === 'object') {
      noSqlSanitize(obj[key]);
    }
  }
}
function noSqlMiddleware(req, res, next) {
  try {
    noSqlSanitize(req.body);
    noSqlSanitize(req.params);
  } catch (err) {
    console.warn('NoSQL sanitize error:', err);
  }
  next();
}

module.exports = function applySecurity(app) {
  // HTTP headers protection
  app.use(helmet());

  // Prevent HTTP parameter pollution
  app.use(hpp());

  // Enable CORS
  app.use(cors());

  // Rate limiting
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP
    message: 'Too many requests from this IP, please try again later.'
  });
  app.use(limiter);

  // Apply sanitizers
  app.use(noSqlMiddleware);
  app.use(xssMiddleware);

  console.log('✅ Security middlewares applied successfully (Express 5 safe).');
};
