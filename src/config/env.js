/**
 * Loads and validates environment variables.
 * This file ensures all required env variables are available
 * before the application starts.
 */

const dotenv = require('dotenv');

// Load variables from .env file into process.env
dotenv.config();

/**
 * List of required environment variables.
 * If any variable is missing, the app will fail fast.
 */
const requiredEnvVars = [
  'PORT',
  'MONGO_URI',
  'JWT_ACCESS_SECRET',
  'JWT_REFRESH_SECRET',
  'JWT_ACCESS_EXPIRES',
  'JWT_REFRESH_EXPIRES'
];

// Check if all required variables are present
requiredEnvVars.forEach((key) => {
  if (!process.env[key]) {
    console.error(`Missing environment variable: ${key}`);
    process.exit(1);
  }
});

/**
 * Export env values in a single object.
 * This avoids accessing process.env directly everywhere.
 */
module.exports = {
  port: process.env.PORT,
  mongoUri: process.env.MONGO_URI,

  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET,
    refreshSecret: process.env.JWT_REFRESH_SECRET,
    accessExpiresIn: process.env.JWT_ACCESS_EXPIRES,
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES
  }
};
