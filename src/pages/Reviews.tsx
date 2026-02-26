import React, { useState } from 'react';
import { reviews as allReviews } from '@/data/reviews';
import { products } from '@/data/products';
import ReviewCard from '@/components/ReviewCard';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

const Reviews: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [filter, setFilter] = useState<'all' | '5' | '4' | '3' | '2' | '1'>('all');
  const [showWriteReview, setShowWriteReview] = useState(false);
  const [newReview, setNewReview] = useState({
    productId: '',
    rating: 5,
    comment: ''
  });

  const filteredReviews = filter === 'all' 
    ? allReviews 
    : allReviews.filter(r => r.rating === parseInt(filter));

  const averageRating = allReviews.reduce((acc, r) => acc + r.rating, 0) / allReviews.length;

  const ratingCounts = [5, 4, 3, 2, 1].map(stars => ({
    stars,
    count: allReviews.filter(r => r.rating === stars).length,
    percentage: (allReviews.filter(r => r.rating === stars).length / allReviews.length) * 100
  }));

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Review submitted successfully! It will appear after moderation.');
    setShowWriteReview(false);
    setNewReview({ productId: '', rating: 5, comment: '' });
  };

  return (
    <div className="min-h-screen bg-dt-black pt-20">
      {/* Header */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="caption-text text-dt-lime mb-4">TESTIMONIALS</p>
          <h1 className="heading-2 text-white mb-4">Customer Reviews</h1>
          <p className="text-white/70">
            See what our customers say about our products and services.
          </p>
        </div>
      </div>

      {/* Rating Summary */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-8">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Overall Rating */}
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-4 mb-4">
                <span className="text-6xl font-bold text-white">{averageRating.toFixed(1)}</span>
                <div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-5 h-5 ${i < Math.floor(averageRating) ? 'text-yellow-400 fill-current' : 'text-white/20'}`}
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-white/60">Based on {allReviews.length} reviews</p>
                </div>
              </div>
              
              {isAuthenticated && (
                <button
                  onClick={() => setShowWriteReview(!showWriteReview)}
                  className="btn-primary"
                >
                  {showWriteReview ? 'Cancel' : 'Write a Review'}
                </button>
              )}
            </div>

            {/* Rating Breakdown */}
            <div className="space-y-2">
              {ratingCounts.map(({ stars, count, percentage }) => (
                <button
                  key={stars}
                  onClick={() => setFilter(filter === String(stars) ? 'all' : String(stars) as any)}
                  className={`w-full flex items-center gap-3 p-2 rounded-lg transition-colors ${
                    filter === String(stars) ? 'bg-dt-lime/20' : 'hover:bg-white/5'
                  }`}
                >
                  <span className="text-white text-sm w-8">{stars}★</span>
                  <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-yellow-400 rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-white/60 text-sm w-10 text-right">{count}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Write Review Form */}
        {showWriteReview && (
          <div className="bg-white rounded-2xl p-8 mb-8">
            <h2 className="heading-3 text-dt-black mb-6">Write a Review</h2>
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-dt-black mb-2">Product</label>
                <select
                  value={newReview.productId}
                  onChange={(e) => setNewReview(prev => ({ ...prev, productId: e.target.value }))}
                  required
                  className="input-light"
                >
                  <option value="">Select a product</option>
                  {products.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-dt-black mb-2">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewReview(prev => ({ ...prev, rating: star }))}
                      className="w-10 h-10"
                    >
                      <svg
                        className={`w-8 h-8 ${star <= newReview.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-dt-black mb-2">Your Review</label>
                <textarea
                  value={newReview.comment}
                  onChange={(e) => setNewReview(prev => ({ ...prev, comment: e.target.value }))}
                  required
                  rows={4}
                  className="input-light resize-none"
                  placeholder="Share your experience..."
                />
              </div>
              
              <button type="submit" className="btn-primary">
                Submit Review
              </button>
            </form>
          </div>
        )}

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-hide">
          {['all', '5', '4', '3', '2', '1'].map((rating) => (
            <button
              key={rating}
              onClick={() => setFilter(rating as any)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                filter === rating
                  ? 'bg-dt-lime text-dt-black'
                  : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}
            >
              {rating === 'all' ? 'All Reviews' : `${rating} Stars`}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        {filteredReviews.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-white/60">No reviews found for this filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reviews;
