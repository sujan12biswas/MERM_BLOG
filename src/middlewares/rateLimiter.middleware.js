const rateLimit = require('express-rate-limit');

/**
 * Rate limiter for authentication-related routes.
 * This helps protect the application from brute-force attacks.
 *
 * Example use cases:
 * - Login
 * - Register
 * - OAuth callbacks
 */
const authRateLimiter = rateLimit({
  // Time window for rate limiting (15 minutes)
  windowMs: 15 * 60 * 1000,

  // Maximum number of requests allowed per IP in the time window
  max: 100,

  // Message sent when rate limit is exceeded
  message: {
    success: false,
    message: 'Too many requests. Please try again later.'
  },

  // Standard headers help clients understand rate limit status
  standardHeaders: true,

  // Disable legacy X-RateLimit headers
  legacyHeaders: false
});

module.exports = authRateLimiter;
