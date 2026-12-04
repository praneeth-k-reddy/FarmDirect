import express from 'express';
import {
  createRazorpayOrder,
  verifyPayment,
  handlePaymentFailure,
  confirmCODOrder,
  getPaymentByOrder
} from '../controllers/paymentController.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

// All payment routes require authentication
router.use(protect);

router.post('/create-order', createRazorpayOrder);
router.post('/verify', verifyPayment);
router.post('/failure', handlePaymentFailure);
router.post('/confirm-cod', confirmCODOrder);
router.get('/order/:orderId', getPaymentByOrder);

export default router;
