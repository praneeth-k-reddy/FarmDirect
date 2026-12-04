import asyncHandler from 'express-async-handler';
import Product from '../models/Product.js';
import FarmerProfile from '../models/FarmerProfile.js';

// @desc    Create a new product
// @route   POST /api/products
// @access  Private (Farmer only)
export const createProduct = asyncHandler(async (req, res) => {
  const {
    name,
    description,
    category,
    images,
    price,
    unit,
    stock,
    minimumOrder,
    harvestDate,
    isSurplus,
    isOrganic
  } = req.body;

  // Validate required fields
  if (!name || !description || !category || !price || !unit) {
    res.status(400);
    throw new Error('Please provide all required product details');
  }

  // Check if farmer profile exists
  const farmerProfile = await FarmerProfile.findOne({ user: req.user._id });

  if (!farmerProfile) {
    res.status(404);
    throw new Error('Please create your farmer profile first');
  }

  // Create product
  const product = await Product.create({
    farmer: req.user._id,
    farmerProfile: farmerProfile._id,
    name,
    description,
    category,
    images: images || [],
    price,
    unit,
    stock: stock || 0,
    minimumOrder: minimumOrder || 1,
    harvestDate,
    isSurplus: isSurplus || false,
    isOrganic: isOrganic || false
  });

  const populatedProduct = await Product.findById(product._id)
    .populate('category', 'name slug')
    .populate('farmer', 'name email phone')
    .populate('farmerProfile', 'farmName farmAddress rating');

  res.status(201).json({
    success: true,
    data: populatedProduct
  });
});

// @desc    Get all products (with filters, search, pagination)
// @route   GET /api/products
// @access  Public
export const getProducts = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const skip = (page - 1) * limit;

  // Build query
  const query = { status: 'active' };

  // Search by name or description
  if (req.query.search) {
    query.$text = { $search: req.query.search };
  }

  // Filter by category
  if (req.query.category) {
    query.category = req.query.category;
  }

  // Filter by farmer
  if (req.query.farmer) {
    query.farmer = req.query.farmer;
  }

  // Filter by price range
  if (req.query.minPrice || req.query.maxPrice) {
    query.price = {};
    if (req.query.minPrice) query.price.$gte = parseFloat(req.query.minPrice);
    if (req.query.maxPrice) query.price.$lte = parseFloat(req.query.maxPrice);
  }

  // Filter by organic
  if (req.query.isOrganic === 'true') {
    query.isOrganic = true;
  }

  // Filter by surplus
  if (req.query.isSurplus === 'true') {
    query.isSurplus = true;
  }

  // Sort options
  let sort = { createdAt: -1 };
  if (req.query.sort === 'price_asc') sort = { price: 1 };
  else if (req.query.sort === 'price_desc') sort = { price: -1 };
  else if (req.query.sort === 'rating') sort = { 'rating.average': -1 };
  else if (req.query.sort === 'popular') sort = { sold: -1 };

  // Get total count
  const total = await Product.countDocuments(query);

  // Get products
  const products = await Product.find(query)
    .populate('category', 'name slug icon')
    .populate('farmer', 'name email phone')
    .populate('farmerProfile', 'farmName farmAddress rating')
    .sort(sort)
    .skip(skip)
    .limit(limit);

  res.json({
    success: true,
    data: products,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalItems: total,
      itemsPerPage: limit
    }
  });
});

// @desc    Get single product by ID
// @route   GET /api/products/:id
// @access  Public
export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id)
    .populate('category', 'name slug icon')
    .populate('farmer', 'name email phone avatar')
    .populate('farmerProfile', 'farmName farmAddress description rating totalOrders');

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  // Increment views
  product.views += 1;
  await product.save();

  res.json({
    success: true,
    data: product
  });
});

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private (Farmer only - own products)
export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  // Check ownership
  if (product.farmer.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to update this product');
  }

  // Update fields
  const {
    name,
    description,
    category,
    images,
    price,
    unit,
    stock,
    minimumOrder,
    harvestDate,
    isSurplus,
    isOrganic,
    status
  } = req.body;

  if (name) product.name = name;
  if (description) product.description = description;
  if (category) product.category = category;
  if (images) product.images = images;
  if (price !== undefined) product.price = price;
  if (unit) product.unit = unit;
  if (stock !== undefined) product.stock = stock;
  if (minimumOrder !== undefined) product.minimumOrder = minimumOrder;
  if (harvestDate) product.harvestDate = harvestDate;
  if (isSurplus !== undefined) product.isSurplus = isSurplus;
  if (isOrganic !== undefined) product.isOrganic = isOrganic;
  if (status) product.status = status;

  await product.save();

  const updatedProduct = await Product.findById(product._id)
    .populate('category', 'name slug')
    .populate('farmer', 'name email phone')
    .populate('farmerProfile', 'farmName farmAddress rating');

  res.json({
    success: true,
    data: updatedProduct
  });
});

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private (Farmer only - own products)
export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  // Check ownership
  if (product.farmer.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to delete this product');
  }

  await product.deleteOne();

  res.json({
    success: true,
    message: 'Product deleted successfully'
  });
});

// @desc    Get farmer's own products
// @route   GET /api/products/my-products
// @access  Private (Farmer only)
export const getMyProducts = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const query = { farmer: req.user._id };

  // Filter by status
  if (req.query.status) {
    query.status = req.query.status;
  }

  // Get total count
  const total = await Product.countDocuments(query);

  // Get products
  const products = await Product.find(query)
    .populate('category', 'name slug icon')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.json({
    success: true,
    data: products,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalItems: total,
      itemsPerPage: limit
    }
  });
});

// @desc    Update product stock
// @route   PATCH /api/products/:id/stock
// @access  Private (Farmer only - own products)
export const updateProductStock = asyncHandler(async (req, res) => {
  const { stock } = req.body;

  if (stock === undefined || stock < 0) {
    res.status(400);
    throw new Error('Please provide valid stock quantity');
  }

  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  // Check ownership
  if (product.farmer.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to update this product');
  }

  product.stock = stock;
  await product.save();

  res.json({
    success: true,
    message: 'Stock updated successfully',
    data: {
      _id: product._id,
      name: product.name,
      stock: product.stock,
      status: product.status
    }
  });
});

// @desc    Get products by category
// @route   GET /api/products/category/:categoryId
// @access  Public
export const getProductsByCategory = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const skip = (page - 1) * limit;

  const query = {
    category: req.params.categoryId,
    status: 'active'
  };

  const total = await Product.countDocuments(query);

  const products = await Product.find(query)
    .populate('category', 'name slug icon')
    .populate('farmer', 'name email')
    .populate('farmerProfile', 'farmName farmAddress rating')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.json({
    success: true,
    data: products,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalItems: total,
      itemsPerPage: limit
    }
  });
});
