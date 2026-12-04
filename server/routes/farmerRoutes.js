import express from 'express';
import {
  createOrUpdateFarmerProfile,
  getMyFarmerProfile,
  getFarmerProfileById,
  getFarmerProfileByUserId,
  getVerifiedFarmers,
  uploadVerificationDocuments,
  getFarmerStats
} from '../controllers/farmerController.js';
import protect from '../middleware/authMiddleware.js';
import { isFarmer } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Public routes
router.get('/verified', getVerifiedFarmers);
router.get('/profile/:id', getFarmerProfileById);
router.get('/user/:userId', getFarmerProfileByUserId);

// Protected farmer routes
router.use(protect);
router.use(isFarmer);

router.post('/profile', createOrUpdateFarmerProfile);
router.get('/profile', getMyFarmerProfile);
router.post('/documents', uploadVerificationDocuments);
router.get('/stats', getFarmerStats);

export default router;
