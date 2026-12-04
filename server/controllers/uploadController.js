import asyncHandler from 'express-async-handler';
import { uploadToCloudinary, deleteFromCloudinary } from '../middleware/uploadMiddleware.js';

// @desc    Upload single image
// @route   POST /api/upload/single
// @access  Private
export const uploadSingleImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('Please upload an image');
  }

  const uploadedImage = await uploadToCloudinary(req.file.buffer, 'farmdirect/general');

  res.json({
    success: true,
    data: uploadedImage
  });
});

// @desc    Upload multiple images
// @route   POST /api/upload/multiple
// @access  Private
export const uploadMultipleImages = asyncHandler(async (req, res) => {
  if (!req.files || req.files.length === 0) {
    res.status(400);
    throw new Error('Please upload at least one image');
  }

  const uploadPromises = req.files.map(file => 
    uploadToCloudinary(file.buffer, 'farmdirect/products')
  );

  const uploadedImages = await Promise.all(uploadPromises);

  res.json({
    success: true,
    data: uploadedImages
  });
});

// @desc    Delete image from Cloudinary
// @route   DELETE /api/upload/:publicId
// @access  Private
export const deleteImage = asyncHandler(async (req, res) => {
  const { publicId } = req.body;

  if (!publicId) {
    res.status(400);
    throw new Error('Please provide image public ID');
  }

  // Replace forward slashes that were converted in URL
  const decodedPublicId = publicId.replace(/%2F/g, '/');

  const deleted = await deleteFromCloudinary(decodedPublicId);

  if (!deleted) {
    res.status(500);
    throw new Error('Failed to delete image');
  }

  res.json({
    success: true,
    message: 'Image deleted successfully'
  });
});
