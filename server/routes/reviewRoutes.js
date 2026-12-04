import express from 'express';
import {
  createReview,
  getProductReviews,
  getFarmerReviews,
  updateReview,
  deleteReview,
  respondToReview
} from '../controllers/reviewController.js';
import protect from '../middleware/authMiddleware.js';
import { isCustomer, isFarmer } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Public routes
router.get('/product/:productId', getProductReviews);
router.get('/farmer/:farmerId', getFarmerReviews);

// Protected routes
router.use(protect);

router.post('/', isCustomer, createReview);
router.put('/:id', updateReview);
router.delete('/:id', deleteReview);
router.post('/:id/respond', isFarmer, respondToReview);

export default router;
