const jwt = require('jsonwebtoken');
const User = require('../models/User.model');

/**
 * Protects private routes.
 * - Verifies JWT access token
 * - Blocks users who are banned by admin
 */
module.exports = async (req, res, next) => {
    console.log("From here")
  // Extract token from Authorization header (Bearer <token>)
  const token = req.headers.authorization?.split(' ')[1];

  // If token is missing, request is unauthorized
  if (!token) {
    return res.status(401).json({ message: 'Unauthorized access' });
  }

  try {
    // Verify token validity and expiration
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

    // Fetch user from database to check current account status
    const user = await User.findById(decoded.id);

    // If user does not exist or is banned, block access
    if (!user || user.isBanned) {
      return res.status(403).json({
        message: 'Your account has been banned. Please contact admin.'
      });
    }

    // Attach decoded user data to request object
    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};
