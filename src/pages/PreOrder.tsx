import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { getProductById, products } from '@/data/products';
import { branches } from '@/data/branches';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

const PreOrder: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const [searchParams] = useSearchParams();
  const { user, isAuthenticated } = useAuth();
  
  const initialProduct = productId ? getProductById(productId) : null;
  const initialQuantity = parseInt(searchParams.get('quantity') || '1', 10);

  const [formData, setFormData] = useState({
    productId: initialProduct?.id || '',
    quantity: initialQuantity,
    branchId: branches[0].id,
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    location: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || ''
      }));
    }
  }, [user]);

  const selectedProduct = formData.productId ? getProductById(formData.productId) : null;
  const totalPrice = selectedProduct ? selectedProduct.price * formData.quantity : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    toast.success('Pre-order submitted successfully! We will contact you soon to confirm.');
    setIsSubmitting(false);
    
    // Reset form if not authenticated
    if (!isAuthenticated) {
      setFormData(prev => ({
        ...prev,
        name: '',
        email: '',
        phone: '',
        location: '',
        message: ''
      }));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-UG', {
      style: 'currency',
      currency: 'UGX',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-dt-black pt-20">
      {/* Header */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="caption-text text-dt-lime mb-4">PLACE ORDER</p>
          <h1 className="heading-2 text-white mb-4">Pre-Order</h1>
          <p className="text-white/70">
            Reserve your products today. We&apos;ll contact you to confirm availability and arrange pickup or delivery.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Order Form */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
              <h2 className="heading-3 text-white mb-6">Order Details</h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Product Selection */}
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Product *</label>
                  <select
                    name="productId"
                    value={formData.productId}
                    onChange={handleChange}
                    required
                    className="input-dt"
                  >
                    <option value="" className="bg-dt-black">Select a product</option>
                    {products.filter(p => p.inStock).map(product => (
                      <option key={product.id} value={product.id} className="bg-dt-black">
                        {product.name} - {formatPrice(product.price)}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Quantity & Branch */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">Quantity *</label>
                    <input
                      type="number"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      min={1}
                      max={10}
                      required
                      className="input-dt"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">Branch *</label>
                    <select
                      name="branchId"
                      value={formData.branchId}
                      onChange={handleChange}
                      required
                      className="input-dt"
                    >
                      {branches.map(branch => (
                        <option key={branch.id} value={branch.id} className="bg-dt-black">
                          {branch.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="border-t border-white/10 pt-4 mt-4">
                  <h3 className="font-semibold text-white mb-4">Contact Information</h3>
                  
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="input-dt"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="input-dt"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 mt-4">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Phone *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="input-dt"
                        placeholder="+256..."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Your Location</label>
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className="input-dt"
                        placeholder="City/District"
                      />
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Additional Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={3}
                    className="input-dt resize-none"
                    placeholder="Any special requests or questions..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || !selectedProduct}
                  className="w-full btn-primary justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Submitting...
                    </>
                  ) : (
                    <>
                      Place Pre-Order
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Order Summary */}
            <div>
              <div className="bg-dt-lime/10 border border-dt-lime/20 rounded-2xl p-8 sticky top-24">
                <h2 className="heading-3 text-white mb-6">Order Summary</h2>
                
                {selectedProduct ? (
                  <>
                    <div className="flex items-center gap-4 mb-6">
                      <img
                        src={selectedProduct.image}
                        alt={selectedProduct.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div>
                        <h3 className="font-semibold text-white">{selectedProduct.name}</h3>
                        <p className="text-dt-gray text-sm">{formatPrice(selectedProduct.price)} each</p>
                      </div>
                    </div>

                    <div className="space-y-3 border-t border-white/10 pt-4">
                      <div className="flex justify-between text-white/70">
                        <span>Quantity</span>
                        <span>{formData.quantity}</span>
                      </div>
                      <div className="flex justify-between text-white/70">
                        <span>Unit Price</span>
                        <span>{formatPrice(selectedProduct.price)}</span>
                      </div>
                    </div>

                    <div className="border-t border-white/10 pt-4 mt-4">
                      <div className="flex justify-between items-center">
                        <span className="text-white font-semibold">Total</span>
                        <span className="text-2xl font-bold text-dt-lime">{formatPrice(totalPrice)}</span>
                      </div>
                    </div>

                    <div className="mt-6 p-4 bg-white/5 rounded-lg">
                      <p className="text-sm text-white/60">
                        <span className="text-dt-lime">*</span> This is a pre-order request. 
                        We will contact you to confirm availability and arrange payment.
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-dt-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                    </div>
                    <p className="text-white/60">Select a product to see order summary</p>
                  </div>
                )}

                {/* Contact Info */}
                <div className="mt-8 pt-6 border-t border-white/10">
                  <p className="text-sm text-white/60 mb-3">Need help?</p>
                  <div className="flex gap-3">
                    <a
                      href="tel:+256751800773"
                      className="flex-1 px-4 py-2 bg-white/5 text-white text-sm rounded-lg text-center hover:bg-white/10 transition-colors"
                    >
                      Call Us
                    </a>
                    <a
                      href="https://wa.me/256751800773"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-4 py-2 bg-green-500/20 text-green-400 text-sm rounded-lg text-center hover:bg-green-500/30 transition-colors"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreOrder;
