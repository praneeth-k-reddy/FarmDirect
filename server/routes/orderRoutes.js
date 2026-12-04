import express from 'express';
import {
  createOrder,
  getMyOrders,
  getFarmerOrders,
  getOrderById,
  updateOrderStatus,
  cancelOrder,
  getOrderStats
} from '../controllers/orderController.js';
import protect from '../middleware/authMiddleware.js';
import { isCustomer, isFarmer } from '../middleware/roleMiddleware.js';

const router = express.Router();

// All routes require authentication
router.use(protect);

// Customer routes
router.post('/', isCustomer, createOrder);
router.get('/my-orders', isCustomer, getMyOrders);
router.put('/:id/cancel', cancelOrder);

// Farmer routes
router.get('/farmer-orders', isFarmer, getFarmerOrders);
router.put('/:id/status', updateOrderStatus);

// Common routes
router.get('/stats', getOrderStats);
router.get('/:id', getOrderById);

export default router;
