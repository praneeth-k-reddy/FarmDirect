import { useState, useEffect } from 'react';
import { Star, ThumbsUp, MessageCircle, Send } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../config/api';
import { formatDistanceToNow } from 'date-fns';

const ReviewSection = ({ productId }) => {
  const { user, isAuthenticated, isCustomer } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [canReview, setCanReview] = useState(false);

  useEffect(() => {
    fetchReviews();
    if (isAuthenticated && isCustomer) {
      checkCanReview();
    }
  }, [productId, isAuthenticated, isCustomer]);

  const fetchReviews = async () => {
    try {
      const response = await api.get(`/reviews/product/${productId}`);
      if (response.data.success) {
        setReviews(response.data.data);
      }
    } catch (error) {
      console.error('Failed to fetch reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkCanReview = async () => {
    try {
      // Check if user has purchased and received this product
      const response = await api.get('/orders/my-orders');
      if (response.data.success) {
        const deliveredOrders = response.data.data.filter(
          order => order.status === 'delivered' && 
          order.items.some(item => item.product._id === productId)
        );
        setCanReview(deliveredOrders.length > 0);
      }
    } catch (error) {
      console.error('Failed to check review eligibility:', error);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    
    if (!comment.trim()) {
      alert('Please write a review comment');
      return;
    }

    try {
      setSubmitting(true);
      const response = await api.post('/reviews', {
        product: productId,
        rating,
        comment: comment.trim()
      });

      if (response.data.success) {
        alert('Review submitted successfully!');
        setComment('');
        setRating(5);
        setShowReviewForm(false);
        fetchReviews();
        setCanReview(false);
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (rating, interactive = false, size = 'w-5 h-5') => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${size} ${
              star <= rating
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300'
            } ${interactive ? 'cursor-pointer hover:fill-yellow-300 hover:text-yellow-300' : ''}`}
            onClick={() => interactive && setRating(star)}
          />
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <p className="text-center text-gray-500">Loading reviews...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Customer Reviews ({reviews.length})
        </h2>
        
        {isAuthenticated && isCustomer && canReview && !showReviewForm && (
          <button
            onClick={() => setShowReviewForm(true)}
            className="btn-primary text-sm"
          >
            Write a Review
          </button>
        )}
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <div className="mb-6 p-4 border border-primary-200 rounded-lg bg-primary-50">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Write Your Review</h3>
          <form onSubmit={handleSubmitReview}>
            {/* Rating */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Rating
              </label>
              {renderStars(rating, true, 'w-8 h-8')}
            </div>

            {/* Comment */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Review
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows="4"
                className="input-field"
                placeholder="Share your experience with this product..."
                required
              />
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-3">
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary flex items-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Submitting...' : 'Submit Review'}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowReviewForm(false)}
                className="btn-outline"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Reviews List */}
      {reviews.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <MessageCircle className="w-12 h-12 mx-auto mb-3 text-gray-400" />
          <p>No reviews yet. Be the first to review this product!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {reviews.map((review) => (
            <div key={review._id} className="border-b border-gray-200 pb-6 last:border-0">
              {/* Review Header */}
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {review.user?.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{review.user?.name || 'Anonymous'}</p>
                      <p className="text-sm text-gray-500">
                        {formatDistanceToNow(new Date(review.createdAt), { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                  {renderStars(review.rating)}
                </div>
              </div>

              {/* Review Comment */}
              <p className="text-gray-700 mb-3">{review.comment}</p>

              {/* Farmer Response */}
              {review.farmerResponse && (
                <div className="ml-8 mt-3 p-3 bg-gray-50 rounded-lg border-l-4 border-primary-600">
                  <div className="flex items-center space-x-2 mb-2">
                    <ThumbsUp className="w-4 h-4 text-primary-600" />
                    <span className="text-sm font-semibold text-gray-900">Farmer Response</span>
                  </div>
                  <p className="text-sm text-gray-700">{review.farmerResponse}</p>
                </div>
              )}

              {/* Verified Purchase Badge */}
              <div className="mt-3">
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  ✓ Verified Purchase
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReviewSection;
