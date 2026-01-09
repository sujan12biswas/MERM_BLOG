const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema(
  {
    // Stores user's full name
    name: {
      type: String,
      required: true,
      trim: true
    },

    // Email is used as unique identifier for login
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true
    },

    // Password is required only for normal (email/password) login
    // Social login users will not use this field
    password: {
      type: String,
      select: false
    },

    // Defines what actions a user can perform in the system
    role: {
      type: String,
      enum: ['ADMIN', 'USER'],
      default: 'USER'
    },

    // Indicates how the user registered or logged in
    // Helps differentiate between local and social login users
    provider: {
      type: String,
      enum: ['local', 'google', 'facebook'],
      default: 'local'
    },

    // Stores unique ID provided by Google or Facebook
    providerId: {
      type: String
    },

    // Used by admin to disable a user's access without deleting data
    isBanned: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

/**
 * Hashes password before saving user.
 * This runs only when the password field is created or updated.
 */
userSchema.pre('save', async function (next) {
  // If password is not modified, skip hashing
  if (!this.isModified('password')) return next();

  this.password = await bcrypt.hash(this.password, 12);
  next();
});

/**
 * Compares entered password with stored hashed password.
 * Used during login for authentication.
 */
userSchema.methods.comparePassword = function (password) {
  return bcrypt.compare(password, this.password);
};

module.exports = mongoose.model('User', userSchema);
