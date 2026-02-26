import React from 'react';
import { Link } from 'react-router-dom';
import { services } from '@/data/services';

const Services: React.FC = () => {
  const getIcon = (iconName: string) => {
    const icons: Record<string, React.ReactNode> = {
      Sun: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      Camera: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        </svg>
      ),
      Droplets: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
      Wrench: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        </svg>
      ),
      Monitor: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      MessageCircle: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      )
    };
    return icons[iconName] || icons.MessageCircle;
  };

  return (
    <div className="min-h-screen bg-dt-black pt-20">
      {/* Hero */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-16">
        <div className="text-center max-w-3xl mx-auto">
          <p className="caption-text text-dt-lime mb-4">OUR SERVICES</p>
          <h1 className="heading-2 text-white mb-6">Professional Installation & Support</h1>
          <p className="text-white/70 text-lg">
            We provide end-to-end services from consultation to installation and maintenance. 
            Our certified technicians ensure your systems work perfectly.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="group bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-dt-lime/50 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-dt-lime/20 rounded-xl flex items-center justify-center text-dt-lime mb-6 group-hover:bg-dt-lime group-hover:text-dt-black transition-colors">
                {getIcon(service.icon)}
              </div>
              
              <h3 className="font-sora font-bold text-xl text-white mb-3">
                {service.name}
              </h3>
              
              <p className="text-white/60 mb-6">
                {service.description}
              </p>

              <ul className="space-y-2 mb-6">
                {service.features.slice(0, 4).map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-white/70">
                    <svg className="w-4 h-4 text-dt-lime flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between pt-6 border-t border-white/10">
                <span className="text-dt-lime font-semibold">{service.price}</span>
                <Link
                  to="/contact"
                  className="text-white hover:text-dt-lime transition-colors flex items-center gap-1"
                >
                  Book Now
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Process Section */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-16 bg-dt-black-light">
        <div className="text-center mb-12">
          <p className="caption-text text-dt-lime mb-4">HOW IT WORKS</p>
          <h2 className="heading-2 text-white">Our Process</h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {[
            { step: '01', title: 'Consultation', desc: 'Free assessment of your needs' },
            { step: '02', title: 'Quote', desc: 'Transparent pricing, no hidden fees' },
            { step: '03', title: 'Installation', desc: 'Professional setup by experts' },
            { step: '04', title: 'Support', desc: 'Ongoing maintenance & warranty' }
          ].map((item, index) => (
            <div key={index} className="text-center">
              <div className="w-20 h-20 bg-dt-lime/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-dt-lime">{item.step}</span>
              </div>
              <h3 className="font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-white/60 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-16">
        <div className="bg-dt-lime rounded-2xl p-8 md:p-12 text-center">
          <h2 className="heading-3 text-dt-black mb-4">Ready to Get Started?</h2>
          <p className="text-dt-black/70 max-w-xl mx-auto mb-6">
            Contact us today for a free consultation and quote. We&apos;ll help you find 
            the perfect solution for your needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="px-6 py-3 bg-dt-black text-white font-semibold rounded-lg hover:bg-dt-black/90 transition-colors"
            >
              Request a Quote
            </Link>
            <a
              href="tel:+256751800773"
              className="px-6 py-3 bg-white text-dt-black font-semibold rounded-lg hover:bg-white/90 transition-colors"
            >
              Call Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
