import asyncHandler from 'express-async-handler';
import User from '../models/User.js';
import FarmerProfile from '../models/FarmerProfile.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import Payment from '../models/Payment.js';
import { createNotification } from './notificationController.js';

// @desc    Get dashboard statistics
// @route   GET /api/admin/stats
// @access  Private (Admin only)
export const getDashboardStats = asyncHandler(async (req, res) => {
  const totalUsers = await User.countDocuments();
  const totalCustomers = await User.countDocuments({ role: 'customer' });
  const totalFarmers = await User.countDocuments({ role: 'farmer' });
  const totalRetailers = await User.countDocuments({ role: 'retailer' });

  const totalProducts = await Product.countDocuments();
  const activeProducts = await Product.countDocuments({ status: 'active' });

  const totalOrders = await Order.countDocuments();
  const pendingOrders = await Order.countDocuments({ status: 'pending' });
  const deliveredOrders = await Order.countDocuments({ status: 'delivered' });

  const pendingVerifications = await FarmerProfile.countDocuments({ verificationStatus: 'pending' });
  const verifiedFarmers = await FarmerProfile.countDocuments({ verificationStatus: 'verified' });

  // Revenue calculation
  const revenueData = await Order.aggregate([
    { $match: { status: 'delivered' } },
    { $group: {
      _id: null,
      totalRevenue: { $sum: '$totalPrice' }
    }}
  ]);

  const totalRevenue = revenueData.length > 0 ? revenueData[0].totalRevenue : 0;

  // Average order value (delivered orders)
  const avgData = await Order.aggregate([
    { $match: { status: 'delivered' } },
    { $group: {
      _id: null,
      avg: { $avg: '$totalPrice' }
    }}
  ]);
  const averageOrderValue = avgData.length > 0 ? Math.round(avgData[0].avg * 100) / 100 : 0;

  // Recent orders
  const recentOrders = await Order.find()
    .populate('customer', 'name email')
    .sort({ createdAt: -1 })
    .limit(5);

  res.json({
    success: true,
    data: {
      users: {
        total: totalUsers,
        customers: totalCustomers,
        farmers: totalFarmers,
        retailers: totalRetailers
      },
      products: {
        total: totalProducts,
        active: activeProducts
      },
      orders: {
        total: totalOrders,
        pending: pendingOrders,
        delivered: deliveredOrders
      },
      revenue: {
        total: totalRevenue,
        averageOrderValue
      },
      pendingVerifications,
      verifiedFarmers,
      recentOrders
    }
  });
});

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private (Admin only)
export const getUsers = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const query = {};

  // Filter by role
  if (req.query.role) {
    query.role = req.query.role;
  }

  // Filter by status
  if (req.query.status === 'active') {
    query.isActive = true;
  } else if (req.query.status === 'inactive') {
    query.isActive = false;
  }

  const total = await User.countDocuments(query);

  const users = await User.find(query)
    .select('-password')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.json({
    success: true,
    data: users,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalItems: total,
      itemsPerPage: limit
    }
  });
});

// @desc    Get user by ID
// @route   GET /api/admin/users/:id
// @access  Private (Admin only)
export const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  // If farmer, get farmer profile
  let additionalData = {};
  if (user.role === 'farmer') {
    const farmerProfile = await FarmerProfile.findOne({ user: user._id });
    additionalData.farmerProfile = farmerProfile;
  }

  res.json({
    success: true,
    data: {
      ...user.toObject(),
      ...additionalData
    }
  });
});

// @desc    Update user status
// @route   PUT /api/admin/users/:id/status
// @access  Private (Admin only)
export const updateUserStatus = asyncHandler(async (req, res) => {
  const { isActive } = req.body;

  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  user.isActive = isActive;
  await user.save();

  // Create notification
  await createNotification(
    user._id,
    'system',
    'Account Status Updated',
    `Your account has been ${isActive ? 'activated' : 'suspended'}`,
    null
  );

  res.json({
    success: true,
    data: user
  });
});

// @desc    Get farmer verification requests
// @route   GET /api/admin/verifications
// @access  Private (Admin only)
export const getVerificationRequests = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const query = { verificationStatus: req.query.status || 'pending' };

  const total = await FarmerProfile.countDocuments(query);

  const requests = await FarmerProfile.find(query)
    .populate('user', 'name email phone')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.json({
    success: true,
    data: requests,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalItems: total,
      itemsPerPage: limit
    }
  });
});

// @desc    Update farmer verification status
// @route   PUT /api/admin/verifications/:id
// @access  Private (Admin only)
export const updateVerificationStatus = asyncHandler(async (req, res) => {
  const { status, reason } = req.body;

  if (!['verified', 'rejected'].includes(status)) {
    res.status(400);
    throw new Error('Invalid status');
  }

  const farmerProfile = await FarmerProfile.findById(req.params.id);

  if (!farmerProfile) {
    res.status(404);
    throw new Error('Farmer profile not found');
  }

  farmerProfile.verificationStatus = status;
  await farmerProfile.save();

  // Update user verification status
  await User.findByIdAndUpdate(farmerProfile.user, {
    isVerified: status === 'verified'
  });

  // Create notification
  await createNotification(
    farmerProfile.user,
    'verification',
    status === 'verified' ? 'Verification Approved' : 'Verification Rejected',
    status === 'verified'
      ? 'Congratulations! Your farmer profile has been verified.'
      : `Your verification request was rejected. ${reason || ''}`,
    '/farmer/profile'
  );

  res.json({
    success: true,
    message: `Farmer ${status === 'verified' ? 'verified' : 'rejected'} successfully`,
    data: farmerProfile
  });
});

// @desc    Get all orders (admin)
// @route   GET /api/admin/orders
// @access  Private (Admin only)
export const getAllOrders = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const query = {};

  // Filter by status
  if (req.query.status) {
    query.status = req.query.status;
  }

  const total = await Order.countDocuments(query);

  const orders = await Order.find(query)
    .populate('customer', 'name email')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.json({
    success: true,
    data: orders,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalItems: total,
      itemsPerPage: limit
    }
  });
});

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private (Admin only)
export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  // Cannot delete admin users
  if (user.role === 'admin') {
    res.status(403);
    throw new Error('Cannot delete admin users');
  }

  await user.deleteOne();

  res.json({
    success: true,
    message: 'User deleted successfully'
  });
});
