import React from 'react';
import { Link } from 'react-router-dom';
import { branches } from '@/data/branches';

const About: React.FC = () => {
  const stats = [
    { value: '1000+', label: 'Installations' },
    { value: '4', label: 'Branches' },
    { value: '50+', label: 'Products' },
    { value: '98%', label: 'Satisfaction' }
  ];

  const values = [
    {
      title: 'Quality First',
      description: 'We only sell genuine, tested products from trusted manufacturers.',
      icon: 'award'
    },
    {
      title: 'Customer Focus',
      description: 'Your satisfaction is our priority. We go the extra mile to help.',
      icon: 'heart'
    },
    {
      title: 'Expert Support',
      description: 'Our team is trained and experienced in all our product lines.',
      icon: 'users'
    },
    {
      title: 'Fair Pricing',
      description: 'Competitive prices without compromising on quality.',
      icon: 'tag'
    }
  ];

  return (
    <div className="min-h-screen bg-dt-black pt-20">
      {/* Hero */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-16">
        <div className="text-center max-w-3xl mx-auto">
          <p className="caption-text text-dt-lime mb-4">ABOUT US</p>
          <h1 className="heading-2 text-white mb-6">
            Powering Homes, <span className="text-dt-lime">Securing Lives</span>
          </h1>
          <p className="text-white/70 text-lg">
            DT Solar & CCTV Cameras is Uganda&apos;s trusted source for solar energy solutions, 
            security systems, and home electronics. We are committed to bringing reliable, 
            affordable technology to every home and business.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
              <p className="text-3xl md:text-4xl font-bold text-dt-lime mb-2">{stat.value}</p>
              <p className="text-white/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Story */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="/about/showroom.jpg"
              alt="DT Solar Showroom"
              className="rounded-2xl w-full"
            />
          </div>
          <div>
            <p className="caption-text text-dt-lime mb-4">OUR STORY</p>
            <h2 className="heading-3 text-white mb-6">From Small Shop to Trusted Brand</h2>
            <div className="space-y-4 text-white/70">
              <p>
                DT Solar & CCTV Cameras started with a simple mission: to make solar energy 
                and security technology accessible to every Ugandan household. What began as 
                a small shop in Nansana has grown into a trusted brand with four branches 
                across Uganda.
              </p>
              <p>
                We believe that everyone deserves access to reliable power and security. 
                That&apos;s why we offer products at various price points, from basic starter 
                kits to complete home systems.
              </p>
              <p>
                Our team of certified technicians ensures every installation is done right, 
                and our after-sales support means you&apos;re never left in the dark.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-16 bg-dt-black-light">
        <div className="text-center mb-12">
          <p className="caption-text text-dt-lime mb-4">OUR VALUES</p>
          <h2 className="heading-2 text-white">What We Stand For</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <div key={index} className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="w-14 h-14 bg-dt-lime/20 rounded-xl flex items-center justify-center text-dt-lime mb-4">
                {value.icon === 'award' && (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                )}
                {value.icon === 'heart' && (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                )}
                {value.icon === 'users' && (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                )}
                {value.icon === 'tag' && (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                )}
              </div>
              <h3 className="font-semibold text-white mb-2">{value.title}</h3>
              <p className="text-white/60 text-sm">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Branches */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-16">
        <div className="text-center mb-12">
          <p className="caption-text text-dt-lime mb-4">VISIT US</p>
          <h2 className="heading-2 text-white">Our Branches</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {branches.map((branch) => (
            <div key={branch.id} className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="w-12 h-12 bg-dt-lime/20 rounded-lg flex items-center justify-center text-dt-lime mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-white mb-1">{branch.name}</h3>
              <p className="text-white/60 text-sm mb-3">{branch.address}</p>
              <a
                href={`tel:${branch.phone}`}
                className="text-dt-lime text-sm hover:underline"
              >
                {branch.phone}
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-16">
        <div className="bg-dt-lime rounded-2xl p-8 md:p-12 text-center">
          <h2 className="heading-3 text-dt-black mb-4">Ready to Work With Us?</h2>
          <p className="text-dt-black/70 max-w-xl mx-auto mb-6">
            Whether you need solar power, security cameras, or home electronics, 
            we&apos;re here to help. Get in touch today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="px-6 py-3 bg-dt-black text-white font-semibold rounded-lg hover:bg-dt-black/90 transition-colors"
            >
              Contact Us
            </Link>
            <Link
              to="/products"
              className="px-6 py-3 bg-white text-dt-black font-semibold rounded-lg hover:bg-white/90 transition-colors"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
