/**
 * Logs important user activities.
 * This is useful for debugging, auditing, and admin monitoring.
 */
module.exports = (req, res, next) => {
  const userId = req.user?.id || 'Guest';

  console.log(
    `[ACTIVITY] User: ${userId} | Method: ${req.method} | Path: ${req.originalUrl}`
  );

  next();
};
