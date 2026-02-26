import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '@/types';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
  className?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, className = '' }) => {
  const { isAuthenticated, isFavorite, addToFavorites, removeFromFavorites } = useAuth();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-UG', {
      style: 'currency',
      currency: 'UGX',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      toast.error('Please login to add favorites');
      return;
    }

    if (isFavorite(product.id)) {
      removeFromFavorites(product.id);
      toast.success('Removed from favorites');
    } else {
      addToFavorites(product.id);
      toast.success('Added to favorites');
    }
  };

  return (
    <Link
      to={`/products/${product.id}`}
      className={`group block bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-dt-lime/50 transition-all duration-300 ${className}`}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <span className="px-2 py-1 bg-dt-lime text-dt-black text-xs font-semibold rounded">
              NEW
            </span>
          )}
          {product.originalPrice && (
            <span className="px-2 py-1 bg-red-500 text-white text-xs font-semibold rounded">
              SALE
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className="absolute top-3 right-3 w-10 h-10 bg-dt-black/50 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-dt-black"
        >
          <svg
            className={`w-5 h-5 ${isFavorite(product.id) ? 'text-red-500 fill-current' : 'text-white'}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        {/* Quick Actions */}
        <div className="absolute bottom-3 left-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">
          <Link
            to={`/pre-order/${product.id}`}
            onClick={(e) => e.stopPropagation()}
            className="flex-1 px-3 py-2 bg-dt-lime text-dt-black text-sm font-semibold rounded-lg text-center hover:bg-dt-lime-dark transition-colors"
          >
            Pre-order
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs text-dt-gray uppercase tracking-wider mb-1">
          {product.category.replace('-', ' ')}
        </p>
        <h3 className="font-semibold text-white mb-2 line-clamp-2 group-hover:text-dt-lime transition-colors">
          {product.name}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-white/20'}`}
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
          <span className="text-xs text-dt-gray ml-1">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-dt-lime">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-dt-gray line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Stock Status */}
        <p className={`text-xs mt-2 ${product.inStock ? 'text-green-400' : 'text-red-400'}`}>
          {product.inStock ? 'In Stock' : 'Out of Stock'}
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
