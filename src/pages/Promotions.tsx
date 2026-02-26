import React from 'react';
import { Link } from 'react-router-dom';
import { promotions } from '@/data/promotions';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';

const Promotions: React.FC = () => {
  const activePromotions = promotions.filter(p => p.isActive);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-dt-black pt-20">
      {/* Header */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="caption-text text-dt-lime mb-4">SPECIAL OFFERS</p>
          <h1 className="heading-2 text-white mb-4">Current Promotions</h1>
          <p className="text-white/70">
            Take advantage of our limited-time offers on solar systems, CCTV cameras, and more.
          </p>
        </div>
      </div>

      {/* Promotions List */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-8">
        {activePromotions.length > 0 ? (
          <div className="space-y-8">
            {activePromotions.map((promo) => {
              const promoProducts = promo.productIds 
                ? products.filter(p => promo.productIds?.includes(p.id))
                : [];

              return (
                <div
                  key={promo.id}
                  className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden"
                >
                  {/* Promo Header */}
                  <div className="relative aspect-[21/9] md:aspect-[3/1]">
                    <img
                      src={promo.image}
                      alt={promo.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-dt-black/90 via-dt-black/50 to-transparent"></div>
                    <div className="absolute inset-0 flex items-center p-8">
                      <div className="max-w-lg">
                        {promo.discount && (
                          <span className="inline-block px-3 py-1 bg-dt-lime text-dt-black text-sm font-bold rounded-full mb-3">
                            {promo.discount}
                          </span>
                        )}
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                          {promo.title}
                        </h2>
                        <p className="text-white/80 mb-4">{promo.description}</p>
                        <p className="text-sm text-white/60">
                          Valid until {formatDate(promo.validTo)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Promo Products */}
                  {promoProducts.length > 0 && (
                    <div className="p-8">
                      <h3 className="font-semibold text-white mb-4">Eligible Products</h3>
                      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {promoProducts.map(product => (
                          <ProductCard key={product.id} product={product} />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-dt-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-white mb-2">No Active Promotions</h2>
            <p className="text-white/60 mb-6">Check back later for new offers!</p>
            <Link to="/products" className="btn-primary">
              Browse Products
            </Link>
          </div>
        )}
      </div>

      {/* Newsletter */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-16">
        <div className="bg-dt-lime/10 border border-dt-lime/20 rounded-2xl p-8 md:p-12 text-center">
          <h2 className="heading-3 text-white mb-4">Never Miss a Deal</h2>
          <p className="text-white/70 max-w-xl mx-auto mb-6">
            Subscribe to get notified about new promotions and exclusive offers.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert('Thanks for subscribing! (Demo feature)');
            }}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder:text-dt-gray focus:outline-none focus:border-dt-lime"
            />
            <button type="submit" className="btn-primary">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Promotions;
