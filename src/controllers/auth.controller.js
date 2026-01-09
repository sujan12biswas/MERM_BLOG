const User = require('../models/User.model');
const jwt = require('jsonwebtoken');
/**
 * Generates JWT access & refresh tokens
 */
const generateTokens = (user) => {
  const payload = {
    id: user._id,
    role: user.role
  };

  const accessToken = jwt.sign(payload, process.env.JWT_ACCESS_SECRET, {
    expiresIn: process.env.JWT_ACCESS_EXPIRES
  });

  const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES
  });

  return { accessToken, refreshToken };
};



/**
 * Register user
 */
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'User already exists'
      });
    }

    // Hash password
    // const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    await User.create({
      name,
      email,
      password: password,
      role: 'USER'
    });

    return res.status(201).json({
      success: true,
      message: 'User registered successfully'
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: 'Registration failed'
    });
  }
};


/**
 * Manual login with email & password
 */
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    console.log("Req body-->",req.body)

    // Find user and explicitly include password
    const user = await User.findOne({ email }).select('+password');
    console.log("User-->",user);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    console.log("password-->",password)
    // Compare password
    const isMatch = await user.comparePassword(password);
    console.log("isMatch-->",isMatch)

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    if (user.isBanned) {
  return res.status(403).json({
    success: false,
    message: 'Your account has been banned'
  });
}

    // Generate JWT tokens
    const accessToken = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_ACCESS_SECRET,
      { expiresIn: '15m' }
    );

    const refreshToken = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: '7d' }
    );

    // Remove password before sending user object
    user.password = undefined;

    res.status(200).json({
      success: true,
      message: 'Login successful',
      user,
      tokens: {
        accessToken,
        refreshToken
      }
    });
  } catch (error) {
    next(error);
  }
};


/**
 * Generates new access token using refresh token
 */
exports.refreshToken = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({
        success: false,
        message: 'Refresh token is required'
      });
    }

    // Verify refresh token
    const decoded = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET
    );

    // Check if user still exists
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid refresh token'
      });
    }

    // Generate new access token
    const newAccessToken = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_ACCESS_SECRET,
      { expiresIn: process.env.JWT_ACCESS_EXPIRES }
    );

    res.status(200).json({
      success: true,
      accessToken: newAccessToken
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired refresh token'
    });
  }
};




exports.oauthSuccess = async (req, res, next) => {
  try {
    // Passport puts the authenticated user here
    const user = req.user;

    if (!user) {
      return res.redirect('/login');
    }

    // Generate JWT access token
    const accessToken = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_ACCESS_SECRET,
      { expiresIn: '15m' }
    );

    // Generate JWT refresh token
    const refreshToken = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: '7d' }
    );

    const frontendUrl =
      process.env.FRONTEND_URL;

    // Redirect to React OAuth handler
    res.redirect(
      `${frontendUrl}/oauth-success?accessToken=${accessToken}&refreshToken=${refreshToken}`
    );
  } catch (error) {
    next(error);
  }
};