const express = require('express');
const passport = require('passport');
const app = express();
require('./config/passport');
const cors = require('cors');

app.use(
  cors({
    origin: process.env.FRONTEND_URL, // frontend URL
    credentials: true
  })
);

/**
 * Parses incoming JSON requests.
 * Required for reading request bodies in POST/PUT APIs.
 */
app.use(express.json());

/**
 * Initializes Passport for OAuth authentication.
 * We are not using sessions because authentication is handled using JWT.
 */
app.use(passport.initialize());

/**
 * Application Routes
 * All routes are versioned to make future upgrades easier.
 */
app.use('/api/v1/auth', require('./routes/auth.routes'));
app.use('/api/v1/posts', require('./routes/post.routes'));
app.use('/api/v1/admin', require('./routes/admin.routes'));
app.use('/api/v1/comments', require('./routes/comment.routes'));



/**
 * Centralized error handling middleware.
 * Any error thrown from controllers or services
 * will be handled here in a consistent format.
 */
app.use(require('./middlewares/error.middleware'));

module.exports = app;
