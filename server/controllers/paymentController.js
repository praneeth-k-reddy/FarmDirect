import asyncHandler from 'express-async-handler';
import crypto from 'crypto';
import Razorpay from 'razorpay';
import Order from '../models/Order.js';
import Payment from '../models/Payment.js';

// Initialize Razorpay (only if credentials are provided)
let razorpayInstance = null;

if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
  razorpayInstance = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
  });
}

// @desc    Create Razorpay order
// @route   POST /api/payments/create-order
// @access  Private
export const createRazorpayOrder = asyncHandler(async (req, res) => {
  const { orderId } = req.body;

  if (!razorpayInstance) {
    res.status(500);
    throw new Error('Payment gateway not configured');
  }

  const order = await Order.findById(orderId);

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  if (order.customer.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized');
  }

  // Create Razorpay order
  const options = {
    amount: Math.round(order.totalPrice * 100), // Amount in paise
    currency: 'INR',
    receipt: order.orderNumber,
    notes: {
      orderId: order._id.toString(),
      customerName: req.user.name
    }
  };

  try {
    const razorpayOrder = await razorpayInstance.orders.create(options);

    // Update order with Razorpay order ID
    order.paymentDetails.razorpayOrderId = razorpayOrder.id;
    await order.save();

    // Update payment record
    await Payment.findOneAndUpdate(
      { order: order._id },
      { razorpayOrderId: razorpayOrder.id }
    );

    res.json({
      success: true,
      data: {
        orderId: razorpayOrder.id,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        keyId: process.env.RAZORPAY_KEY_ID
      }
    });
  } catch (error) {
    res.status(500);
    throw new Error('Failed to create payment order');
  }
});

// @desc    Verify Razorpay payment
// @route   POST /api/payments/verify
// @access  Private
export const verifyPayment = asyncHandler(async (req, res) => {
  const { orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;

  if (!razorpayInstance) {
    res.status(500);
    throw new Error('Payment gateway not configured');
  }

  const order = await Order.findById(orderId);

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  if (order.customer.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized');
  }

  // Verify signature
  const body = razorpayOrderId + '|' + razorpayPaymentId;
  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(body.toString())
    .digest('hex');

  if (expectedSignature !== razorpaySignature) {
    res.status(400);
    throw new Error('Payment verification failed');
  }

  // Update order
  order.paymentStatus = 'completed';
  order.paymentDetails.razorpayPaymentId = razorpayPaymentId;
  order.paymentDetails.razorpaySignature = razorpaySignature;
  order.paymentDetails.paidAt = Date.now();
  order.status = 'confirmed';
  order.statusHistory.push({
    status: 'confirmed',
    updatedBy: req.user._id,
    note: 'Payment completed'
  });
  await order.save();

  // Update payment record
  await Payment.findOneAndUpdate(
    { order: order._id },
    {
      status: 'completed',
      razorpayPaymentId,
      razorpaySignature,
      paidAt: Date.now()
    }
  );

  res.json({
    success: true,
    message: 'Payment verified successfully',
    data: order
  });
});

// @desc    Handle payment failure
// @route   POST /api/payments/failure
// @access  Private
export const handlePaymentFailure = asyncHandler(async (req, res) => {
  const { orderId, error } = req.body;

  const order = await Order.findById(orderId);

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  if (order.customer.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized');
  }

  // Update payment status
  await Payment.findOneAndUpdate(
    { order: order._id },
    {
      status: 'failed',
      failureReason: error
    }
  );

  res.json({
    success: true,
    message: 'Payment failure recorded'
  });
});

// @desc    Confirm COD order
// @route   POST /api/payments/confirm-cod
// @access  Private
export const confirmCODOrder = asyncHandler(async (req, res) => {
  const { orderId } = req.body;

  const order = await Order.findById(orderId);

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  if (order.customer.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized');
  }

  if (order.paymentMethod !== 'cod') {
    res.status(400);
    throw new Error('This is not a COD order');
  }

  // Update order status
  order.status = 'confirmed';
  order.statusHistory.push({
    status: 'confirmed',
    updatedBy: req.user._id,
    note: 'COD order confirmed'
  });
  await order.save();

  res.json({
    success: true,
    message: 'COD order confirmed',
    data: order
  });
});

// @desc    Get payment details
// @route   GET /api/payments/order/:orderId
// @access  Private
export const getPaymentByOrder = asyncHandler(async (req, res) => {
  const payment = await Payment.findOne({ order: req.params.orderId })
    .populate('order')
    .populate('user', 'name email');

  if (!payment) {
    res.status(404);
    throw new Error('Payment not found');
  }

  // Check access
  const order = await Order.findById(payment.order);
  const isCustomer = order.customer.toString() === req.user._id.toString();
  const isFarmer = order.items.some(item => item.farmer.toString() === req.user._id.toString());
  const isAdmin = req.user.role === 'admin';

  if (!isCustomer && !isFarmer && !isAdmin) {
    res.status(403);
    throw new Error('Not authorized');
  }

  res.json({
    success: true,
    data: payment
  });
});
