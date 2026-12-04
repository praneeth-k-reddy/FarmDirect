import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  farmer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  comment: {
    type: String,
    required: true,
    maxlength: 500
  },
  images: [{
    url: String,
    publicId: String
  }],
  isVerifiedPurchase: {
    type: Boolean,
    default: true
  },
  isApproved: {
    type: Boolean,
    default: true
  },
  farmerResponse: {
    comment: String,
    respondedAt: Date
  }
}, {
  timestamps: true
});

// Create indexes
reviewSchema.index({ product: 1, customer: 1 }, { unique: true });
reviewSchema.index({ farmer: 1, createdAt: -1 });
reviewSchema.index({ rating: -1 });

// Update product rating after save
reviewSchema.post('save', async function() {
  const Product = mongoose.model('Product');
  const Review = mongoose.model('Review');
  
  const stats = await Review.aggregate([
    { $match: { product: this.product, isApproved: true } },
    { $group: {
      _id: '$product',
      avgRating: { $avg: '$rating' },
      count: { $sum: 1 }
    }}
  ]);

  if (stats.length > 0) {
    await Product.findByIdAndUpdate(this.product, {
      'rating.average': Math.round(stats[0].avgRating * 10) / 10,
      'rating.count': stats[0].count
    });
  }
});

const Review = mongoose.model('Review', reviewSchema);

export default Review;
