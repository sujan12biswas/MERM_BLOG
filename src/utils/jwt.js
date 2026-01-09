const jwt = require('jsonwebtoken');

/**
 * Generates JWT access token
 */
const generateAccessToken = (payload) =>
  jwt.sign(payload, process.env.JWT_ACCESS_SECRET, {
    expiresIn: process.env.JWT_ACCESS_EXPIRES
  });

/**
 * Generates JWT refresh token
 */
const generateRefreshToken = (payload) =>
  jwt.sign(payload, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES
  });

module.exports = {
  generateAccessToken,
  generateRefreshToken
};
