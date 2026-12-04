import asyncHandler from 'express-async-handler';
import crypto from 'crypto';
import { OAuth2Client } from 'google-auth-library';
import User from '../models/User.js';
import FarmerProfile from '../models/FarmerProfile.js';
import generateToken from '../utils/generateToken.js';

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone, role, address } = req.body;

  // Validate required fields
  if (!name || !email || !password) {
    res.status(400);
    throw new Error('Please provide name, email and password');
  }

  // Check if user already exists
  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error('User already exists with this email');
  }

  // Validate role
  const allowedRoles = ['customer', 'farmer', 'retailer'];
  const userRole = role && allowedRoles.includes(role) ? role : 'customer';

  // Create user
  const user = await User.create({
    name,
    email,
    password,
    phone,
    role: userRole,
    address
  });

  if (user) {
    res.status(201).json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        isVerified: user.isVerified,
        token: generateToken(user._id)
      }
    });
  } else {
    res.status(400);
    throw new Error('Invalid user data');
  }
});

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Validate required fields
  if (!email || !password) {
    res.status(400);
    throw new Error('Please provide email and password');
  }

  // Find user and include password field
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    res.status(401);
    throw new Error('Invalid email or password');
  }

  // Check if account is active
  if (!user.isActive) {
    res.status(403);
    throw new Error('Your account has been suspended. Please contact support');
  }

  // Check password
  const isPasswordMatch = await user.comparePassword(password);

  if (!isPasswordMatch) {
    res.status(401);
    throw new Error('Invalid email or password');
  }

  res.json({
    success: true,
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      isVerified: user.isVerified,
      avatar: user.avatar,
      address: user.address,
      token: generateToken(user._id)
    }
  });
});

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
export const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  let additionalData = {};

  // If user is a farmer, get farmer profile
  if (user.role === 'farmer') {
    const farmerProfile = await FarmerProfile.findOne({ user: user._id });
    additionalData.farmerProfile = farmerProfile;
  }

  res.json({
    success: true,
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      isVerified: user.isVerified,
      avatar: user.avatar,
      address: user.address,
      ...additionalData
    }
  });
});

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
export const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  // Update allowed fields
  user.name = req.body.name || user.name;
  user.phone = req.body.phone || user.phone;
  user.avatar = req.body.avatar || user.avatar;

  if (req.body.address) {
    user.address = {
      ...user.address,
      ...req.body.address
    };
  }

  const updatedUser = await user.save();

  res.json({
    success: true,
    data: {
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      phone: updatedUser.phone,
      role: updatedUser.role,
      avatar: updatedUser.avatar,
      address: updatedUser.address
    }
  });
});

// @desc    Update password
// @route   PUT /api/auth/password
// @access  Private
export const updatePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    res.status(400);
    throw new Error('Please provide current password and new password');
  }

  if (newPassword.length < 6) {
    res.status(400);
    throw new Error('New password must be at least 6 characters');
  }

  const user = await User.findById(req.user._id).select('+password');

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  // Check current password
  const isPasswordMatch = await user.comparePassword(currentPassword);

  if (!isPasswordMatch) {
    res.status(401);
    throw new Error('Current password is incorrect');
  }

  // Update password
  user.password = newPassword;
  await user.save();

  res.json({
    success: true,
    message: 'Password updated successfully'
  });
});

// @desc    Forgot password - generate reset token
// @route   POST /api/auth/forgot-password
// @access  Public
export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    res.status(400);
    throw new Error('Please provide an email address');
  }

  const user = await User.findOne({ email });

  // Always return success to avoid email enumeration
  if (!user) {
    return res.json({
      success: true,
      message: 'If an account exists with this email, a reset link has been sent'
    });
  }

  // Generate reset token (valid for 10 minutes)
  const resetToken = crypto.randomBytes(32).toString('hex');

  user.resetPasswordToken = crypto
    .createHash('sha256')
    .update(resetToken)
    .digest('hex');
  user.resetPasswordExpire = Date.now() + 10 * 60 * 1000;

  await user.save({ validateBeforeSave: false });

  const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/reset-password/${resetToken}`;

  // NOTE: No email service is configured in this project.
  // In development the reset link is returned in the response so the
  // flow is testable. In production, send this link via email instead.
  const isDev = process.env.NODE_ENV !== 'production';

  res.json({
    success: true,
    message: isDev
      ? 'Reset link generated. (Email delivery is not configured — link shown below in development mode.)'
      : 'If an account exists with this email, a reset link has been sent',
    ...(isDev && { resetUrl })
  });
});

// @desc    Reset password using token
// @route   PUT /api/auth/reset-password
// @access  Public
export const resetPassword = asyncHandler(async (req, res) => {
  const { token, newPassword } = req.body;

  if (!token || !newPassword) {
    res.status(400);
    throw new Error('Please provide a reset token and new password');
  }

  if (newPassword.length < 6) {
    res.status(400);
    throw new Error('Password must be at least 6 characters');
  }

  const hashedToken = crypto
    .createHash('sha256')
    .update(token)
    .digest('hex');

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpire: { $gt: Date.now() }
  });

  if (!user) {
    res.status(400);
    throw new Error('Reset link is invalid or has expired');
  }

  user.password = newPassword;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;

  await user.save();

  res.json({
    success: true,
    message: 'Password has been reset successfully. Please login with your new password.',
    data: {
      token: generateToken(user._id)
    }
  });
});

// @desc    Google OAuth — accept Google userInfo, sign in or register
// @route   POST /api/auth/google
// @access  Public
export const googleAuth = asyncHandler(async (req, res) => {
  const { userInfo, role } = req.body;

  if (!userInfo || !userInfo.email) {
    res.status(400);
    throw new Error('Google user information is required');
  }

  const { email, name, picture, email_verified, sub: googleId } = userInfo;

  if (!email_verified) {
    res.status(400);
    throw new Error('Google account email is not verified');
  }

  // Check if user already exists
  let user = await User.findOne({ email });

  if (user) {
    if (!user.isActive) {
      res.status(403);
      throw new Error('Your account has been suspended. Please contact support.');
    }
    // Update avatar from Google if still using the default one
    if (picture && (!user.avatar || user.avatar.includes('cloudinary.com/demo'))) {
      user.avatar = picture;
      await user.save({ validateBeforeSave: false });
    }
  } else {
    // New user — create with a secure random password (they'll use Google to sign in)
    const allowedRoles = ['customer', 'farmer', 'retailer'];
    const userRole = role && allowedRoles.includes(role) ? role : 'customer';
    const randomPassword = crypto.randomBytes(32).toString('hex');

    user = await User.create({
      name,
      email,
      password: randomPassword,
      avatar: picture || '',
      role: userRole,
      isVerified: true, // Google email is pre-verified
    });
  }

  res.json({
    success: true,
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      isVerified: user.isVerified,
      avatar: user.avatar,
      address: user.address,
      token: generateToken(user._id),
    },
  });
});
