import express from 'express';
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getMyProducts,
  updateProductStock,
  getProductsByCategory
} from '../controllers/productController.js';
import protect from '../middleware/authMiddleware.js';
import { isFarmer } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Public routes
router.get('/', getProducts);
router.get('/category/:categoryId', getProductsByCategory);
router.get('/:id', getProductById);

// Protected farmer routes
router.use(protect);
router.use(isFarmer);

router.post('/', createProduct);
router.get('/farmer/my-products', getMyProducts);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);
router.patch('/:id/stock', updateProductStock);

export default router;
