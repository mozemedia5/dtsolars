import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { ThemeProvider } from '@/context/ThemeContext';
import Navigation from '@/components/Navigation';
import BottomNav from '@/components/BottomNav';
import LiveChat from '@/components/LiveChat';
import ScrollToTop from '@/components/ScrollToTop';

// Pages
import Home from '@/pages/Home';
import Products from '@/pages/Products';
import ProductDetail from '@/pages/ProductDetail';
import Services from '@/pages/Services';
import Branches from '@/pages/Branches';
import Contact from '@/pages/Contact';
import PreOrder from '@/pages/PreOrder';
import Reviews from '@/pages/Reviews';
import FAQ from '@/pages/FAQ';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import About from '@/pages/About';
import Promotions from '@/pages/Promotions';
import NotFound from '@/pages/NotFound';

// Toast notifications
import { Toaster } from '@/components/ui/sonner';

const AppContent: React.FC = () => {
  const location = useLocation();
  const [showChat, setShowChat] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Don't show bottom nav on auth pages
  const hideBottomNav = location.pathname === '/login' || location.pathname === '/register';

  return (
    <div className="min-h-screen bg-dt-black text-white">
      <Navigation />
      
      <main className={`${isMobile ? 'pb-20' : ''}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/services" element={<Services />} />
          <Route path="/branches" element={<Branches />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/pre-order" element={<PreOrder />} />
          <Route path="/pre-order/:productId" element={<PreOrder />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/about" element={<About />} />
          <Route path="/promotions" element={<Promotions />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {!hideBottomNav && <BottomNav />}
      
      {/* Live Chat Button */}
      {!hideBottomNav && (
        <button
          onClick={() => setShowChat(!showChat)}
          className="fixed bottom-24 right-4 z-40 w-14 h-14 bg-dt-lime text-dt-black rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform duration-200"
          aria-label="Open chat"
        >
          {showChat ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          )}
        </button>
      )}

      {/* Live Chat Panel */}
      {showChat && (
        <LiveChat onClose={() => setShowChat(false)} />
      )}

      <ScrollToTop />
      <Toaster position="top-center" richColors />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
};

export default App;
