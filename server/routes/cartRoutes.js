import express from 'express';
import {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
} from '../controllers/cartController.js';
import protect from '../middleware/authMiddleware.js';
import { isCustomer } from '../middleware/roleMiddleware.js';

const router = express.Router();

// All cart routes require authentication and customer role
router.use(protect);
router.use(isCustomer);

router.route('/')
  .get(getCart)
  .post(addToCart)
  .delete(clearCart);

router.route('/:itemId')
  .put(updateCartItem)
  .delete(removeFromCart);

export default router;
