import React, { useState } from 'react';
import { faqs, categoryLabels } from '@/data/faq';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const FAQ: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['all', ...Array.from(new Set(faqs.map(f => f.category)))];

  const filteredFAQs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-dt-black pt-20">
      {/* Header */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="caption-text text-dt-lime mb-4">HELP CENTER</p>
          <h1 className="heading-2 text-white mb-4">Frequently Asked Questions</h1>
          <p className="text-white/70">
            Find answers to common questions about our products and services.
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-4">
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions..."
              className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder:text-dt-gray focus:outline-none focus:border-dt-lime"
            />
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dt-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-4">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'bg-dt-lime text-dt-black'
                  : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}
            >
              {category === 'all' ? 'All' : categoryLabels[category] || category}
            </button>
          ))}
        </div>
      </div>

      {/* FAQ List */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-8">
        <div className="max-w-3xl mx-auto">
          {filteredFAQs.length > 0 ? (
            <Accordion type="single" collapsible className="space-y-4">
              {filteredFAQs.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="bg-white/5 border border-white/10 rounded-xl px-6 data-[state=open]:border-dt-lime/50"
                >
                  <AccordionTrigger className="text-white hover:text-dt-lime text-left py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-white/70 pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-dt-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-white/60 mb-2">No questions found</p>
              <p className="text-white/40 text-sm">Try adjusting your search or filter</p>
            </div>
          )}
        </div>
      </div>

      {/* Still Need Help */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="heading-3 text-white mb-4">Still Have Questions?</h2>
          <p className="text-white/60 mb-6">
            Can&apos;t find what you&apos;re looking for? Reach out to our team directly.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:+256751800773" className="btn-primary">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call Us
            </a>
            <a href="/contact" className="btn-secondary">
              Contact Form
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
