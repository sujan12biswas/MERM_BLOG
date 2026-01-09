const router = require('express').Router();
const passport = require('passport');
const authController = require('../controllers/auth.controller');
const rateLimiter = require('../middlewares/rateLimiter.middleware');


/**
 * Register new user
 */
router.post('/register', rateLimiter, authController.register);


/**
 * Manual login (email & password)
 */
router.post('/login', rateLimiter, authController.login);

/**
 * Refresh access token
 */
router.post('/refresh-token', authController.refreshToken);

/**
 * Google OAuth Login
 * Rate limiting is applied to prevent abuse.
 */
router.get(
  '/google',
  rateLimiter,
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

/**
 * Google OAuth Callback
 * Rate limiting protects callback endpoint as well.
 */
router.get(
  '/google/callback',
  rateLimiter,
  passport.authenticate('google', { session: false }),
  authController.oauthSuccess
);

/**
 * Facebook OAuth Login
 * Rate limiting is applied to prevent abuse.
 */
router.get(
  '/facebook',
  rateLimiter,
  passport.authenticate('facebook', { scope: ['email'] })
);

/**
 * Facebook OAuth Callback
 * Rate limiting protects callback endpoint as well.
 */
router.get(
  '/facebook/callback',
  rateLimiter,
  passport.authenticate('facebook', { session: false }),
  authController.oauthSuccess
);

module.exports = router;
