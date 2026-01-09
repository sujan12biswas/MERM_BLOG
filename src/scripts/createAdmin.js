const mongoose = require('mongoose');
const User = require('../models/User.model');
const path = require('path');
const dotenv = require('dotenv');

/**
 * Load environment variables from root .env file
 */
dotenv.config({
  path: path.resolve(__dirname, '../../.env')
});



(async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const adminExists = await User.findOne({ email: 'sujanbiswas12899@gmail.com' });

  if (!adminExists) {
    await User.create({
      name: 'Super Admin',
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
      role: 'ADMIN',
      provider: 'local'
    });

    console.log('Admin user created');
  } else {
    console.log('Admin already exists');
  }

  process.exit();
})();
