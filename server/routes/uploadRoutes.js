import express from 'express';
import {
  uploadSingleImage,
  uploadMultipleImages,
  deleteImage
} from '../controllers/uploadController.js';
import protect from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

// All upload routes are protected
router.use(protect);

router.post('/single', upload.single('image'), uploadSingleImage);
router.post('/multiple', upload.array('images', 5), uploadMultipleImages);
router.delete('/', deleteImage);

export default router;
