import asyncHandler from 'express-async-handler';
import FarmerProfile from '../models/FarmerProfile.js';
import User from '../models/User.js';

// @desc    Create or update farmer profile
// @route   POST /api/farmer/profile
// @access  Private (Farmer only)
export const createOrUpdateFarmerProfile = asyncHandler(async (req, res) => {
  const {
    farmName,
    farmAddress,
    description,
    farmSize,
    farmingType,
    certifications,
    bankDetails
  } = req.body;

  // Validate required fields
  if (!farmName || !farmAddress?.city || !farmAddress?.state || !farmAddress?.pincode) {
    res.status(400);
    throw new Error('Please provide all required farm details');
  }

  // Check if profile already exists
  let farmerProfile = await FarmerProfile.findOne({ user: req.user._id });

  if (farmerProfile) {
    // Update existing profile
    farmerProfile.farmName = farmName;
    farmerProfile.farmAddress = farmAddress;
    farmerProfile.description = description || farmerProfile.description;
    farmerProfile.farmSize = farmSize || farmerProfile.farmSize;
    farmerProfile.farmingType = farmingType || farmerProfile.farmingType;
    farmerProfile.certifications = certifications || farmerProfile.certifications;
    farmerProfile.bankDetails = bankDetails || farmerProfile.bankDetails;

    await farmerProfile.save();
  } else {
    // Create new profile
    farmerProfile = await FarmerProfile.create({
      user: req.user._id,
      farmName,
      farmAddress,
      description,
      farmSize,
      farmingType,
      certifications,
      bankDetails
    });
  }

  res.status(200).json({
    success: true,
    data: farmerProfile
  });
});

// @desc    Get farmer profile
// @route   GET /api/farmer/profile
// @access  Private (Farmer only)
export const getMyFarmerProfile = asyncHandler(async (req, res) => {
  const farmerProfile = await FarmerProfile.findOne({ user: req.user._id }).populate('user', 'name email phone avatar');

  if (!farmerProfile) {
    res.status(404);
    throw new Error('Farmer profile not found. Please create your profile first.');
  }

  res.json({
    success: true,
    data: farmerProfile
  });
});

// @desc    Get farmer profile by ID
// @route   GET /api/farmer/profile/:id
// @access  Public
export const getFarmerProfileById = asyncHandler(async (req, res) => {
  const farmerProfile = await FarmerProfile.findById(req.params.id).populate('user', 'name email phone avatar');

  if (!farmerProfile) {
    res.status(404);
    throw new Error('Farmer profile not found');
  }

  res.json({
    success: true,
    data: farmerProfile
  });
});

// @desc    Get farmer profile by user ID
// @route   GET /api/farmer/user/:userId
// @access  Public
export const getFarmerProfileByUserId = asyncHandler(async (req, res) => {
  const farmerProfile = await FarmerProfile.findOne({ user: req.params.userId }).populate('user', 'name email phone avatar');

  if (!farmerProfile) {
    res.status(404);
    throw new Error('Farmer profile not found');
  }

  res.json({
    success: true,
    data: farmerProfile
  });
});

// @desc    Get all verified farmers
// @route   GET /api/farmer/verified
// @access  Public
export const getVerifiedFarmers = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const skip = (page - 1) * limit;

  // Build query
  const query = { verificationStatus: 'verified' };

  // Location filter
  if (req.query.city) {
    query['farmAddress.city'] = new RegExp(req.query.city, 'i');
  }
  if (req.query.state) {
    query['farmAddress.state'] = new RegExp(req.query.state, 'i');
  }

  // Get total count
  const total = await FarmerProfile.countDocuments(query);

  // Get farmers
  const farmers = await FarmerProfile.find(query)
    .populate('user', 'name email phone avatar')
    .sort({ 'rating.average': -1, createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.json({
    success: true,
    data: farmers,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalItems: total,
      itemsPerPage: limit
    }
  });
});

// @desc    Update verification documents
// @route   POST /api/farmer/documents
// @access  Private (Farmer only)
export const uploadVerificationDocuments = asyncHandler(async (req, res) => {
  const { documents } = req.body;

  if (!documents || !Array.isArray(documents) || documents.length === 0) {
    res.status(400);
    throw new Error('Please provide verification documents');
  }

  const farmerProfile = await FarmerProfile.findOne({ user: req.user._id });

  if (!farmerProfile) {
    res.status(404);
    throw new Error('Farmer profile not found. Please create your profile first.');
  }

  // Add new documents
  farmerProfile.verificationDocuments = documents;
  farmerProfile.verificationStatus = 'pending';

  await farmerProfile.save();

  res.json({
    success: true,
    message: 'Verification documents uploaded successfully',
    data: farmerProfile
  });
});

// @desc    Get farmer statistics
// @route   GET /api/farmer/stats
// @access  Private (Farmer only)
export const getFarmerStats = asyncHandler(async (req, res) => {
  const farmerProfile = await FarmerProfile.findOne({ user: req.user._id });

  if (!farmerProfile) {
    res.status(404);
    throw new Error('Farmer profile not found');
  }

  // Import Product model dynamically to avoid circular dependency
  const Product = (await import('../models/Product.js')).default;

  // Get product statistics
  const totalProducts = await Product.countDocuments({ farmer: req.user._id });
  const activeProducts = await Product.countDocuments({ farmer: req.user._id, status: 'active' });
  const outOfStock = await Product.countDocuments({ farmer: req.user._id, status: 'out_of_stock' });

  res.json({
    success: true,
    data: {
      totalProducts,
      activeProducts,
      outOfStock,
      totalSales: farmerProfile.totalSales,
      totalOrders: farmerProfile.totalOrders,
      rating: farmerProfile.rating,
      verificationStatus: farmerProfile.verificationStatus
    }
  });
});
