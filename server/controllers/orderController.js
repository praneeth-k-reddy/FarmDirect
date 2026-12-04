import asyncHandler from 'express-async-handler';
import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import Payment from '../models/Payment.js';
import mongoose from 'mongoose';
import { createNotification } from './notificationController.js';

// @desc    Create new order
// @route   POST /api/orders
// @access  Private (Customer only)
export const createOrder = asyncHandler(async (req, res) => {
  const {
    deliveryAddress,
    deliveryType,
    pickupLocation,
    paymentMethod,
    notes
  } = req.body;

  // Get user's cart
  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');

  if (!cart || cart.items.length === 0) {
    res.status(400);
    throw new Error('Cart is empty');
  }

  // Validate delivery address
  if (deliveryType === 'delivery') {
    if (!deliveryAddress || !deliveryAddress.name || !deliveryAddress.phone || 
        !deliveryAddress.street || !deliveryAddress.city || !deliveryAddress.state || 
        !deliveryAddress.pincode) {
      res.status(400);
      throw new Error('Please provide complete delivery address');
    }
  }

  // Start session for transaction
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // Verify stock availability and create order items
    const orderItems = [];
    let itemsPrice = 0;

    for (const cartItem of cart.items) {
      const product = await Product.findById(cartItem.product._id).session(session);

      if (!product) {
        throw new Error(`Product ${cartItem.product.name} not found`);
      }

      if (product.status !== 'active') {
        throw new Error(`Product ${product.name} is not available`);
      }

      if (product.stock < cartItem.quantity) {
        throw new Error(`Insufficient stock for ${product.name}. Available: ${product.stock}`);
      }

      // Deduct stock
      product.stock -= cartItem.quantity;
      product.sold += cartItem.quantity;
      await product.save({ session });

      // Add to order items
      orderItems.push({
        product: product._id,
        name: product.name,
        quantity: cartItem.quantity,
        price: cartItem.price,
        unit: cartItem.unit,
        image: product.images[0]?.url || '',
        farmer: product.farmer,
        farmerProfile: product.farmerProfile
      });

      itemsPrice += cartItem.price * cartItem.quantity;
    }

    // Calculate delivery charge
    const deliveryCharge = deliveryType === 'delivery' ? 50 : 0;
    const totalPrice = itemsPrice + deliveryCharge;

    // Create order
    const order = await Order.create([{
      customer: req.user._id,
      items: orderItems,
      deliveryAddress: deliveryType === 'delivery' ? deliveryAddress : null,
      deliveryType,
      pickupLocation: deliveryType === 'pickup' ? pickupLocation : null,
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'pending',
      itemsPrice,
      deliveryCharge,
      totalPrice,
      status: 'pending',
      notes,
      statusHistory: [{
        status: 'pending',
        updatedBy: req.user._id,
        note: 'Order placed'
      }]
    }], { session });

    // Create payment record
    await Payment.create([{
      order: order[0]._id,
      user: req.user._id,
      amount: totalPrice,
      paymentMethod,
      status: paymentMethod === 'cod' ? 'pending' : 'pending'
    }], { session });

    // Clear cart
    cart.items = [];
    await cart.save({ session });

    // Commit transaction
    await session.commitTransaction();

    // Create notifications for farmers
    const farmerIds = [...new Set(orderItems.map(item => item.farmer.toString()))];
    for (const farmerId of farmerIds) {
      await createNotification(
        farmerId,
        'order',
        'New Order Received',
        `You have received a new order #${order[0].orderNumber}`,
        `/farmer/orders/${order[0]._id}`,
        { relatedOrder: order[0]._id }
      );
    }

    // Populate order before sending
    const populatedOrder = await Order.findById(order[0]._id)
      .populate('customer', 'name email phone')
      .populate('items.product', 'name category')
      .populate('items.farmer', 'name email')
      .populate('items.farmerProfile', 'farmName farmAddress');

    res.status(201).json({
      success: true,
      data: populatedOrder
    });
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
});

// @desc    Get customer's orders
// @route   GET /api/orders/my-orders
// @access  Private (Customer only)
export const getMyOrders = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const query = { customer: req.user._id };

  // Filter by status
  if (req.query.status) {
    query.status = req.query.status;
  }

  const total = await Order.countDocuments(query);

  const orders = await Order.find(query)
    .populate('items.product', 'name category')
    .populate('items.farmer', 'name')
    .populate('items.farmerProfile', 'farmName')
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

// @desc    Get farmer's orders
// @route   GET /api/orders/farmer-orders
// @access  Private (Farmer only)
export const getFarmerOrders = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const query = { 'items.farmer': req.user._id };

  // Filter by status
  if (req.query.status) {
    query.status = req.query.status;
  }

  const total = await Order.countDocuments(query);

  const orders = await Order.find(query)
    .populate('customer', 'name email phone')
    .populate('items.product', 'name category')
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

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
export const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate('customer', 'name email phone')
    .populate('items.product', 'name category images')
    .populate('items.farmer', 'name email')
    .populate('items.farmerProfile', 'farmName farmAddress');

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  // Check access rights
  const isCustomer = order.customer._id.toString() === req.user._id.toString();
  const isFarmer = order.items.some(item => item.farmer._id.toString() === req.user._id.toString());
  const isAdmin = req.user.role === 'admin';

  if (!isCustomer && !isFarmer && !isAdmin) {
    res.status(403);
    throw new Error('Not authorized to view this order');
  }

  res.json({
    success: true,
    data: order
  });
});

// @desc    Update order status
// @route   PUT /api/orders/:id/status
// @access  Private (Farmer/Admin)
export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status, note } = req.body;

  const order = await Order.findById(req.params.id);

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  // Check if user is farmer for this order or admin
  const isFarmer = order.items.some(item => item.farmer.toString() === req.user._id.toString());
  const isAdmin = req.user.role === 'admin';

  if (!isFarmer && !isAdmin) {
    res.status(403);
    throw new Error('Not authorized to update this order');
  }

  // Update status
  order.status = status;
  order.statusHistory.push({
    status,
    updatedBy: req.user._id,
    note
  });

  if (status === 'delivered') {
    order.deliveredAt = Date.now();
    order.paymentStatus = 'completed';
  }

  await order.save();

  // Update payment status
  if (status === 'delivered' && order.paymentMethod === 'cod') {
    await Payment.findOneAndUpdate(
      { order: order._id },
      { 
        status: 'completed',
        paidAt: Date.now()
      }
    );
  }

  // Create notification for customer
  await createNotification(
    order.customer,
    'order',
    'Order Status Updated',
    `Your order #${order.orderNumber} is now ${formatStatus(status)}`,
    `/customer/orders/${order._id}`,
    { relatedOrder: order._id }
  );

  res.json({
    success: true,
    data: order
  });
});

// Helper function to format status
function formatStatus(status) {
  return status.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
}

// @desc    Cancel order
// @route   PUT /api/orders/:id/cancel
// @access  Private (Customer/Admin)
export const cancelOrder = asyncHandler(async (req, res) => {
  const { reason } = req.body;

  const order = await Order.findById(req.params.id);

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  // Check access
  const isCustomer = order.customer.toString() === req.user._id.toString();
  const isAdmin = req.user.role === 'admin';

  if (!isCustomer && !isAdmin) {
    res.status(403);
    throw new Error('Not authorized to cancel this order');
  }

  // Check if order can be cancelled
  if (['delivered', 'cancelled'].includes(order.status)) {
    res.status(400);
    throw new Error('Order cannot be cancelled');
  }

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // Restore stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(
        item.product,
        {
          $inc: { stock: item.quantity, sold: -item.quantity }
        },
        { session }
      );
    }

    // Update order
    order.status = 'cancelled';
    order.cancelReason = reason;
    order.statusHistory.push({
      status: 'cancelled',
      updatedBy: req.user._id,
      note: reason
    });
    await order.save({ session });

    // Update payment status
    await Payment.findOneAndUpdate(
      { order: order._id },
      { status: 'failed' },
      { session }
    );

    await session.commitTransaction();

    res.json({
      success: true,
      message: 'Order cancelled successfully',
      data: order
    });
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
});

// @desc    Get order statistics
// @route   GET /api/orders/stats
// @access  Private
export const getOrderStats = asyncHandler(async (req, res) => {
  let query = {};

  if (req.user.role === 'farmer') {
    query = { 'items.farmer': req.user._id };
  } else if (req.user.role === 'customer') {
    query = { customer: req.user._id };
  }

  const totalOrders = await Order.countDocuments(query);
  const pendingOrders = await Order.countDocuments({ ...query, status: 'pending' });
  const completedOrders = await Order.countDocuments({ ...query, status: 'delivered' });
  const cancelledOrders = await Order.countDocuments({ ...query, status: 'cancelled' });

  // Calculate total revenue
  const revenueData = await Order.aggregate([
    { $match: query },
    { $match: { status: 'delivered' } },
    { $group: { _id: null, total: { $sum: '$totalPrice' } } }
  ]);

  const totalRevenue = revenueData.length > 0 ? revenueData[0].total : 0;

  res.json({
    success: true,
    data: {
      totalOrders,
      pendingOrders,
      completedOrders,
      cancelledOrders,
      totalRevenue
    }
  });
});
