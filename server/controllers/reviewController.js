import asyncHandler from 'express-async-handler';
import Review from '../models/Review.js';
import Order from '../models/Order.js';
import Product from '../models/Product.js';

// @desc    Create review
// @route   POST /api/reviews
// @access  Private (Customer only)
export const createReview = asyncHandler(async (req, res) => {
  const { productId, orderId, rating, comment, images } = req.body;

  // Validate rating
  if (!rating || rating < 1 || rating > 5) {
    res.status(400);
    throw new Error('Rating must be between 1 and 5');
  }

  // Check if order exists and belongs to user
  const order = await Order.findById(orderId);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  if (order.customer.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized');
  }

  // Check if order is delivered
  if (order.status !== 'delivered') {
    res.status(400);
    throw new Error('You can only review delivered orders');
  }

  // Check if product is in order
  const orderItem = order.items.find(item => item.product.toString() === productId);
  if (!orderItem) {
    res.status(400);
    throw new Error('Product not found in this order');
  }

  // Check if review already exists
  const existingReview = await Review.findOne({
    product: productId,
    customer: req.user._id
  });

  if (existingReview) {
    res.status(400);
    throw new Error('You have already reviewed this product');
  }

  // Create review
  const review = await Review.create({
    product: productId,
    farmer: orderItem.farmer,
    customer: req.user._id,
    order: orderId,
    rating,
    comment,
    images: images || []
  });

  const populatedReview = await Review.findById(review._id)
    .populate('customer', 'name avatar')
    .populate('product', 'name');

  res.status(201).json({
    success: true,
    data: populatedReview
  });
});

// @desc    Get product reviews
// @route   GET /api/reviews/product/:productId
// @access  Public
export const getProductReviews = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const query = {
    product: req.params.productId,
    isApproved: true
  };

  // Filter by rating
  if (req.query.rating) {
    query.rating = parseInt(req.query.rating);
  }

  const total = await Review.countDocuments(query);

  const reviews = await Review.find(query)
    .populate('customer', 'name avatar')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  // Get rating distribution
  const ratingStats = await Review.aggregate([
    { $match: { product: req.params.productId, isApproved: true } },
    { $group: {
      _id: '$rating',
      count: { $sum: 1 }
    }},
    { $sort: { _id: -1 } }
  ]);

  res.json({
    success: true,
    data: reviews,
    ratingStats,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalItems: total,
      itemsPerPage: limit
    }
  });
});

// @desc    Get farmer reviews
// @route   GET /api/reviews/farmer/:farmerId
// @access  Public
export const getFarmerReviews = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const query = {
    farmer: req.params.farmerId,
    isApproved: true
  };

  const total = await Review.countDocuments(query);

  const reviews = await Review.find(query)
    .populate('customer', 'name avatar')
    .populate('product', 'name images')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.json({
    success: true,
    data: reviews,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalItems: total,
      itemsPerPage: limit
    }
  });
});

// @desc    Update review
// @route   PUT /api/reviews/:id
// @access  Private (Customer - own reviews)
export const updateReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);

  if (!review) {
    res.status(404);
    throw new Error('Review not found');
  }

  if (review.customer.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized');
  }

  const { rating, comment, images } = req.body;

  if (rating) review.rating = rating;
  if (comment) review.comment = comment;
  if (images) review.images = images;

  await review.save();

  const updatedReview = await Review.findById(review._id)
    .populate('customer', 'name avatar')
    .populate('product', 'name');

  res.json({
    success: true,
    data: updatedReview
  });
});

// @desc    Delete review
// @route   DELETE /api/reviews/:id
// @access  Private (Customer - own reviews, Admin)
export const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);

  if (!review) {
    res.status(404);
    throw new Error('Review not found');
  }

  const isOwner = review.customer.toString() === req.user._id.toString();
  const isAdmin = req.user.role === 'admin';

  if (!isOwner && !isAdmin) {
    res.status(403);
    throw new Error('Not authorized');
  }

  await review.deleteOne();

  res.json({
    success: true,
    message: 'Review deleted'
  });
});

// @desc    Farmer respond to review
// @route   POST /api/reviews/:id/respond
// @access  Private (Farmer only)
export const respondToReview = asyncHandler(async (req, res) => {
  const { comment } = req.body;

  if (!comment) {
    res.status(400);
    throw new Error('Please provide a response');
  }

  const review = await Review.findById(req.params.id);

  if (!review) {
    res.status(404);
    throw new Error('Review not found');
  }

  if (review.farmer.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized');
  }

  review.farmerResponse = {
    comment,
    respondedAt: Date.now()
  };

  await review.save();

  const updatedReview = await Review.findById(review._id)
    .populate('customer', 'name avatar')
    .populate('product', 'name');

  res.json({
    success: true,
    data: updatedReview
  });
});
