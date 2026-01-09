const { generateAccessToken, generateRefreshToken } = require('../utils/jwt');

/**
 * Generates tokens after successful OAuth login
 */
const generateOAuthTokens = (user) => {
  const payload = {
    id: user._id,
    role: user.role
  };

  return {
    accessToken: generateAccessToken(payload),
    refreshToken: generateRefreshToken(payload)
  };
};

module.exports = { generateOAuthTokens };
