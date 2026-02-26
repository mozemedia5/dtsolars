import type { Review } from '@/types';

export const reviews: Review[] = [
  {
    id: 'review-1',
    userId: 'user-1',
    userName: 'Jane Nalwoga',
    productId: 'solar-kit-4light',
    rating: 5,
    comment: 'The team explained everything and installed the next day. System works perfectly. My home has never been brighter!',
    createdAt: '2024-12-15T10:30:00Z',
    likes: 24
  },
  {
    id: 'review-2',
    userId: 'user-2',
    userName: 'Moses Kizito',
    productId: 'cctv-kit-4cam',
    rating: 5,
    comment: 'Best price I found for a 4-camera kit. App setup was quick and the image quality is excellent. Highly recommended!',
    createdAt: '2024-12-10T14:20:00Z',
    likes: 18
  },
  {
    id: 'review-3',
    userId: 'user-3',
    userName: 'Sarah Auma',
    productId: 'battery-100ah',
    rating: 5,
    comment: 'They serviced my battery after 6 months—no extra charge. Excellent customer service and support!',
    createdAt: '2024-12-05T09:15:00Z',
    likes: 15
  },
  {
    id: 'review-4',
    userId: 'user-4',
    userName: 'Robert Okello',
    productId: 'pump-solar-1hp',
    rating: 4,
    comment: 'Great solar pump for my farm. Installation was professional and it works reliably even on cloudy days.',
    createdAt: '2024-11-28T16:45:00Z',
    likes: 12
  },
  {
    id: 'review-5',
    userId: 'user-5',
    userName: 'Grace Nakato',
    productId: 'cctv-solar-bulb',
    rating: 5,
    comment: 'The solar bulb camera is amazing! So easy to install and the picture quality is crystal clear. Love the motion alerts.',
    createdAt: '2024-11-20T11:30:00Z',
    likes: 31
  },
  {
    id: 'review-6',
    userId: 'user-6',
    userName: 'David Mukasa',
    productId: 'solar-kit-tv',
    rating: 5,
    comment: 'Finally I can watch TV without worrying about power cuts. The solar system powers my TV for hours!',
    createdAt: '2024-11-15T13:00:00Z',
    likes: 22
  },
  {
    id: 'review-7',
    userId: 'user-7',
    userName: 'Patricia Namuli',
    productId: 'inverter-1kva',
    rating: 4,
    comment: 'Good inverter, runs my essentials smoothly. The LCD display is helpful to monitor power usage.',
    createdAt: '2024-11-10T10:00:00Z',
    likes: 9
  },
  {
    id: 'review-8',
    userId: 'user-8',
    userName: 'John Ssemanda',
    productId: 'tv-32-smart',
    rating: 5,
    comment: 'Excellent smart TV at a great price. The Android system works smoothly and picture quality is superb.',
    createdAt: '2024-11-05T15:30:00Z',
    likes: 17
  },
  {
    id: 'review-9',
    userId: 'user-9',
    userName: 'Mary Nankya',
    productId: 'heater-solar-100l',
    rating: 5,
    comment: 'Hot water all day without electricity bills! The solar heater is a game changer for my family.',
    createdAt: '2024-10-28T08:45:00Z',
    likes: 28
  },
  {
    id: 'review-10',
    userId: 'user-10',
    userName: 'Peter Kasozi',
    productId: 'cctv-kit-2cam',
    rating: 4,
    comment: 'Good starter security system. Easy to set up and the night vision works well. Would recommend for small homes.',
    createdAt: '2024-10-20T12:15:00Z',
    likes: 14
  }
];

export const getReviewsByProduct = (productId: string) => {
  return reviews.filter(review => review.productId === productId);
};

export const getReviewsByBranch = (branchId: string) => {
  return reviews.filter(review => review.branchId === branchId);
};

export const getAverageRating = (productId: string) => {
  const productReviews = getReviewsByProduct(productId);
  if (productReviews.length === 0) return 0;
  const sum = productReviews.reduce((acc, review) => acc + review.rating, 0);
  return Math.round((sum / productReviews.length) * 10) / 10;
};

export const addReview = (review: Omit<Review, 'id' | 'createdAt' | 'likes'>) => {
  const newReview: Review = {
    ...review,
    id: `review-${Date.now()}`,
    createdAt: new Date().toISOString(),
    likes: 0
  };
  reviews.unshift(newReview);
  return newReview;
};

export const likeReview = (reviewId: string) => {
  const review = reviews.find(r => r.id === reviewId);
  if (review) {
    review.likes++;
  }
  return review;
};
