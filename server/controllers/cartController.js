import asyncHandler from 'express-async-handler';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

// @desc    Get user's cart
// @route   GET /api/cart
// @access  Private (Customer only)
export const getCart = asyncHandler(async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id }).populate({
    path: 'items.product',
    populate: {
      path: 'farmer farmerProfile category',
      select: 'name email farmName farmAddress rating category'
    }
  });

  if (!cart) {
    // Create empty cart if doesn't exist
    cart = await Cart.create({
      user: req.user._id,
      items: []
    });
  }

  res.json({
    success: true,
    data: cart
  });
});

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private (Customer only)
export const addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body;

  if (!productId || !quantity) {
    res.status(400);
    throw new Error('Please provide product ID and quantity');
  }

  if (quantity < 1) {
    res.status(400);
    throw new Error('Quantity must be at least 1');
  }

  // Check if product exists and is available
  const product = await Product.findById(productId);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  if (product.status !== 'active') {
    res.status(400);
    throw new Error('Product is not available');
  }

  if (product.stock < quantity) {
    res.status(400);
    throw new Error(`Only ${product.stock} ${product.unit} available in stock`);
  }

  if (quantity < product.minimumOrder) {
    res.status(400);
    throw new Error(`Minimum order quantity is ${product.minimumOrder}`);
  }

  // Find or create cart
  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    cart = await Cart.create({
      user: req.user._id,
      items: []
    });
  }

  // Check if product already in cart
  const existingItemIndex = cart.items.findIndex(
    item => item.product.toString() === productId
  );

  if (existingItemIndex > -1) {
    // Update quantity
    const newQuantity = cart.items[existingItemIndex].quantity + quantity;

    if (newQuantity > product.stock) {
      res.status(400);
      throw new Error(`Cannot add more. Only ${product.stock} ${product.unit} available`);
    }

    cart.items[existingItemIndex].quantity = newQuantity;
  } else {
    // Add new item
    cart.items.push({
      product: productId,
      quantity,
      price: product.price,
      unit: product.unit
    });
  }

  await cart.save();

  // Populate cart before sending
  cart = await Cart.findById(cart._id).populate({
    path: 'items.product',
    populate: {
      path: 'farmer farmerProfile category',
      select: 'name email farmName farmAddress rating'
    }
  });

  res.json({
    success: true,
    message: 'Item added to cart',
    data: cart
  });
});

// @desc    Update cart item quantity
// @route   PUT /api/cart/:itemId
// @access  Private (Customer only)
export const updateCartItem = asyncHandler(async (req, res) => {
  const { quantity } = req.body;

  if (!quantity || quantity < 1) {
    res.status(400);
    throw new Error('Quantity must be at least 1');
  }

  const cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    res.status(404);
    throw new Error('Cart not found');
  }

  const itemIndex = cart.items.findIndex(
    item => item._id.toString() === req.params.itemId
  );

  if (itemIndex === -1) {
    res.status(404);
    throw new Error('Item not found in cart');
  }

  // Check product stock
  const product = await Product.findById(cart.items[itemIndex].product);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  if (quantity > product.stock) {
    res.status(400);
    throw new Error(`Only ${product.stock} ${product.unit} available`);
  }

  if (quantity < product.minimumOrder) {
    res.status(400);
    throw new Error(`Minimum order quantity is ${product.minimumOrder}`);
  }

  // Update quantity
  cart.items[itemIndex].quantity = quantity;
  await cart.save();

  // Populate cart before sending
  const updatedCart = await Cart.findById(cart._id).populate({
    path: 'items.product',
    populate: {
      path: 'farmer farmerProfile category',
      select: 'name email farmName farmAddress rating'
    }
  });

  res.json({
    success: true,
    message: 'Cart updated',
    data: updatedCart
  });
});

// @desc    Remove item from cart
// @route   DELETE /api/cart/:itemId
// @access  Private (Customer only)
export const removeFromCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    res.status(404);
    throw new Error('Cart not found');
  }

  const itemIndex = cart.items.findIndex(
    item => item._id.toString() === req.params.itemId
  );

  if (itemIndex === -1) {
    res.status(404);
    throw new Error('Item not found in cart');
  }

  // Remove item
  cart.items.splice(itemIndex, 1);
  await cart.save();

  // Populate cart before sending
  const updatedCart = await Cart.findById(cart._id).populate({
    path: 'items.product',
    populate: {
      path: 'farmer farmerProfile category',
      select: 'name email farmName farmAddress rating'
    }
  });

  res.json({
    success: true,
    message: 'Item removed from cart',
    data: updatedCart
  });
});

// @desc    Clear cart
// @route   DELETE /api/cart
// @access  Private (Customer only)
export const clearCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    res.status(404);
    throw new Error('Cart not found');
  }

  cart.items = [];
  await cart.save();

  res.json({
    success: true,
    message: 'Cart cleared',
    data: cart
  });
});
