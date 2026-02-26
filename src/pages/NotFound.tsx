import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-dt-black flex items-center justify-center py-12 px-4">
      <div className="text-center">
        {/* 404 */}
        <div className="relative mb-8">
          <span className="text-9xl font-bold text-white/5">404</span>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-6xl font-bold text-dt-lime">404</span>
          </div>
        </div>

        <h1 className="text-2xl font-bold text-white mb-4">Page Not Found</h1>
        <p className="text-white/60 max-w-md mx-auto mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/" className="btn-primary">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Go Home
          </Link>
          <Link to="/products" className="btn-secondary">
            Browse Products
          </Link>
        </div>

        {/* Quick Links */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-white/40 text-sm mb-4">Popular pages</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/products" className="text-dt-lime hover:underline text-sm">Products</Link>
            <Link to="/services" className="text-dt-lime hover:underline text-sm">Services</Link>
            <Link to="/branches" className="text-dt-lime hover:underline text-sm">Branches</Link>
            <Link to="/contact" className="text-dt-lime hover:underline text-sm">Contact</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
