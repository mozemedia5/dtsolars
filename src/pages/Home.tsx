import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { products, getFeaturedProducts } from '@/data/products';
import { branches } from '@/data/branches';
import { promotions } from '@/data/promotions';
import { reviews } from '@/data/reviews';
import ProductCard from '@/components/ProductCard';
import ReviewCard from '@/components/ReviewCard';
import PromotionSlider from '@/components/PromotionSlider';

gsap.registerPlugin(ScrollTrigger);

const Home: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const categoriesRef = useRef<HTMLDivElement>(null);
  const promotionsRef = useRef<HTMLDivElement>(null);
  const reviewsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const featuredProducts = getFeaturedProducts().slice(0, 4);
  const activePromotions = promotions.filter(p => p.isActive).slice(0, 3);
  const latestReviews = reviews.slice(0, 3);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
      gsap.fromTo('.hero-title',
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
      );
      gsap.fromTo('.hero-subtitle',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.4 }
      );
      gsap.fromTo('.hero-cta',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.6 }
      );
      gsap.fromTo('.hero-branches',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.8 }
      );

      // Featured products animation
      gsap.fromTo('.featured-title',
        { x: -50, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: {
            trigger: featuredRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo('.product-card',
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: {
            trigger: featuredRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Categories animation
      gsap.fromTo('.category-card',
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: {
            trigger: categoriesRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Reviews animation
      gsap.fromTo('.review-card',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: {
            trigger: reviewsRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // CTA animation
      gsap.fromTo('.cta-content',
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const categories = [
    {
      id: 'solar-kits',
      name: 'Solar Kits',
      description: 'Complete solar lighting systems for homes',
      image: '/categories/solar-kits.jpg',
      count: products.filter(p => p.category === 'solar-kits').length
    },
    {
      id: 'cctv-cameras',
      name: 'CCTV Cameras',
      description: 'Security cameras and surveillance systems',
      image: '/categories/cctv.jpg',
      count: products.filter(p => p.category === 'cctv-cameras').length
    },
    {
      id: 'batteries-inverters',
      name: 'Batteries & Inverters',
      description: 'Power storage and conversion solutions',
      image: '/categories/batteries.jpg',
      count: products.filter(p => p.category === 'batteries-inverters').length
    },
    {
      id: 'water-pumps',
      name: 'Water Pumps',
      description: 'Solar-powered water pumps and heaters',
      image: '/categories/pumps.jpg',
      count: products.filter(p => p.category === 'water-pumps').length
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/hero/solar-panels.jpg"
            alt="Solar panels"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dt-black via-dt-black/80 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-32">
          <div className="max-w-4xl">
            <h1 className="hero-title heading-display heading-1 text-white mb-6">
              POWER YOUR HOME
              <span className="block text-dt-lime">SECURE YOUR WORLD</span>
            </h1>
            
            <p className="hero-subtitle text-lg md:text-xl text-white/80 max-w-2xl mb-8">
              Premium solar panels, CCTV cameras, batteries, and home electronics. 
              Serving Uganda with quality products and professional installation.
            </p>

            <div className="hero-cta flex flex-wrap gap-4 mb-12">
              <Link to="/products" className="btn-primary">
                Explore Products
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link to="/contact" className="btn-secondary">
                Request a Quote
              </Link>
            </div>

            {/* Branch Locator */}
            <div className="hero-branches">
              <p className="caption-text text-dt-lime mb-3">BRANCH LOCATOR</p>
              <div className="flex flex-wrap gap-3">
                {branches.map((branch) => (
                  <Link
                    key={branch.id}
                    to={`/branches?branch=${branch.id}`}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    {branch.location}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Promotions Section */}
      {activePromotions.length > 0 && (
        <section ref={promotionsRef} className="py-16 bg-dt-black">
          <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="caption-text text-dt-lime mb-2">LIMITED TIME</p>
                <h2 className="heading-2 text-white">Special Offers</h2>
              </div>
              <Link to="/promotions" className="hidden sm:flex items-center gap-2 text-dt-lime hover:underline">
                View All
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <PromotionSlider promotions={activePromotions} />
          </div>
        </section>
      )}

      {/* Featured Products Section */}
      <section ref={featuredRef} className="py-20 bg-dt-black">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="featured-title flex items-end justify-between mb-12">
            <div>
              <p className="caption-text text-dt-lime mb-2">BEST SELLERS</p>
              <h2 className="heading-2 text-white">Featured Products</h2>
            </div>
            <Link to="/products" className="hidden sm:flex items-center gap-2 text-dt-lime hover:underline">
              View All Products
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} className="product-card" />
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link to="/products" className="btn-secondary">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section ref={categoriesRef} className="py-20 bg-dt-black-light">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="text-center mb-12">
            <p className="caption-text text-dt-lime mb-2">BROWSE BY CATEGORY</p>
            <h2 className="heading-2 text-white">Product Categories</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${category.id}`}
                className="category-card group relative overflow-hidden rounded-2xl aspect-[4/5]"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dt-black via-dt-black/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-sora font-bold text-xl text-white mb-1">{category.name}</h3>
                  <p className="text-sm text-white/70 mb-2">{category.description}</p>
                  <p className="text-xs text-dt-lime">{category.count} products</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-dt-black">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="caption-text text-dt-lime mb-2">OUR SERVICES</p>
              <h2 className="heading-2 text-white mb-6">Professional Installation & Support</h2>
              <p className="text-white/70 mb-8">
                We don&apos;t just sell products—we provide complete solutions. From site assessment 
                to installation and ongoing maintenance, our certified technicians ensure your 
                systems work perfectly.
              </p>

              <div className="space-y-4">
                {[
                  { icon: 'Sun', title: 'Solar Installation', desc: 'Complete solar system setup' },
                  { icon: 'Camera', title: 'CCTV Installation', desc: 'Security camera placement & setup' },
                  { icon: 'Wrench', title: 'Maintenance', desc: 'Regular checkups & repairs' },
                  { icon: 'Headphones', title: '24/7 Support', desc: 'Always here to help' }
                ].map((service, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-white/5 rounded-xl">
                    <div className="w-12 h-12 bg-dt-lime/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-dt-lime" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {service.icon === 'Sun' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />}
                        {service.icon === 'Camera' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />}
                        {service.icon === 'Wrench' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />}
                        {service.icon === 'Headphones' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />}
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{service.title}</h3>
                      <p className="text-sm text-white/60">{service.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link to="/services" className="btn-primary mt-8 inline-flex">
                View All Services
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            <div className="relative">
              <img
                src="/services/installation.jpg"
                alt="Professional installation"
                className="rounded-2xl w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-dt-lime p-6 rounded-2xl">
                <p className="text-4xl font-bold text-dt-black">1000+</p>
                <p className="text-sm text-dt-black/70">Installations Completed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section ref={reviewsRef} className="py-20 bg-dt-light">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="text-center mb-12">
            <p className="caption-text text-dt-black/50 mb-2">TESTIMONIALS</p>
            <h2 className="heading-2 text-dt-black">What Customers Say</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {latestReviews.map((review) => (
              <ReviewCard key={review.id} review={review} className="review-card" />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/reviews" className="inline-flex items-center gap-2 px-6 py-3 bg-dt-black text-white font-semibold rounded-lg hover:bg-dt-black/90 transition-colors">
              Read All Reviews
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="py-20 bg-dt-black relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-dt-lime/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-dt-lime/5 rounded-full blur-3xl"></div>
        </div>

        <div className="cta-content relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12 text-center">
          <h2 className="heading-2 text-white mb-4">Ready to Power Up?</h2>
          <p className="text-white/70 max-w-2xl mx-auto mb-8">
            Visit any of our branches or contact us for a free consultation. 
            Let us help you find the perfect solution for your home or business.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-primary">
              Request a Quote
            </Link>
            <a
              href="tel:+256751800773"
              className="btn-secondary"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call Now
            </a>
          </div>

          {/* Branch Quick Links */}
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {branches.map((branch) => (
              <a
                key={branch.id}
                href={`tel:${branch.phone}`}
                className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full text-sm text-white/70 hover:bg-white/10 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4 text-dt-lime" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {branch.location}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dt-black border-t border-white/10 py-16">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <span className="font-sora font-bold text-2xl text-white">DT</span>
                <span className="w-2 h-2 bg-dt-lime rounded-full"></span>
              </div>
              <p className="text-white/60 text-sm mb-4">
                Premium solar systems, CCTV cameras, and home electronics in Uganda.
              </p>
              <div className="flex gap-3">
                <a href="https://facebook.com/dtsolarandcctvcameras" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-dt-lime hover:text-dt-black transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="https://tiktok.com/@dtsolar22" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-dt-lime hover:text-dt-black transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                  </svg>
                </a>
                <a href="https://wa.me/256751800773" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-dt-lime hover:text-dt-black transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Products */}
            <div>
              <h4 className="font-semibold text-white mb-4">Products</h4>
              <ul className="space-y-2">
                <li><Link to="/products?category=solar-kits" className="text-white/60 hover:text-dt-lime text-sm transition-colors">Solar Kits</Link></li>
                <li><Link to="/products?category=cctv-cameras" className="text-white/60 hover:text-dt-lime text-sm transition-colors">CCTV Cameras</Link></li>
                <li><Link to="/products?category=batteries-inverters" className="text-white/60 hover:text-dt-lime text-sm transition-colors">Batteries & Inverters</Link></li>
                <li><Link to="/products?category=water-pumps" className="text-white/60 hover:text-dt-lime text-sm transition-colors">Water Pumps</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold text-white mb-4">Services</h4>
              <ul className="space-y-2">
                <li><Link to="/services" className="text-white/60 hover:text-dt-lime text-sm transition-colors">Installation</Link></li>
                <li><Link to="/services" className="text-white/60 hover:text-dt-lime text-sm transition-colors">Maintenance</Link></li>
                <li><Link to="/services" className="text-white/60 hover:text-dt-lime text-sm transition-colors">Consultation</Link></li>
                <li><Link to="/services" className="text-white/60 hover:text-dt-lime text-sm transition-colors">Support</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-white mb-4">Contact</h4>
              <ul className="space-y-2">
                <li>
                  <a href="tel:+256751800773" className="text-white/60 hover:text-dt-lime text-sm transition-colors flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    +256 751 800773
                  </a>
                </li>
                <li>
                  <a href="mailto:dtsolarandcctvcameras@gmail.com" className="text-white/60 hover:text-dt-lime text-sm transition-colors flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Email Us
                  </a>
                </li>
                <li>
                  <Link to="/branches" className="text-white/60 hover:text-dt-lime text-sm transition-colors flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Find Branches
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">
              &copy; {new Date().getFullYear()} DT Solar & CCTV Cameras. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="/faq" className="text-white/40 hover:text-white text-sm transition-colors">FAQ</Link>
              <Link to="/reviews" className="text-white/40 hover:text-white text-sm transition-colors">Reviews</Link>
              <Link to="/contact" className="text-white/40 hover:text-white text-sm transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
