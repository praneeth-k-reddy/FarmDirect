import express from 'express';
import {
  getDashboardStats,
  getUsers,
  getUserById,
  updateUserStatus,
  getVerificationRequests,
  updateVerificationStatus,
  getAllOrders,
  deleteUser
} from '../controllers/adminController.js';
import protect from '../middleware/authMiddleware.js';
import { isAdmin } from '../middleware/roleMiddleware.js';

const router = express.Router();

// All routes require admin
router.use(protect);
router.use(isAdmin);

router.get('/stats', getDashboardStats);
router.get('/users', getUsers);
router.get('/users/:id', getUserById);
router.put('/users/:id/status', updateUserStatus);
router.delete('/users/:id', deleteUser);

router.get('/verifications', getVerificationRequests);
router.put('/verifications/:id', updateVerificationStatus);

router.get('/orders', getAllOrders);

export default router;
