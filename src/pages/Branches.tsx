import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { branches, getBranchById } from '@/data/branches';
import type { Branch } from '@/types';

const Branches: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    const branchId = searchParams.get('branch');
    if (branchId) {
      const branch = getBranchById(branchId);
      if (branch) {
        setSelectedBranch(branch);
      }
    }
  }, [searchParams]);

  const detectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation({ lat: latitude, lng: longitude });
          
          // Find nearest branch
          let nearest = branches[0];
          let minDistance = Infinity;
          
          branches.forEach(branch => {
            const distance = Math.sqrt(
              Math.pow(branch.coordinates.lat - latitude, 2) +
              Math.pow(branch.coordinates.lng - longitude, 2)
            );
            if (distance < minDistance) {
              minDistance = distance;
              nearest = branch;
            }
          });
          
          setSelectedBranch(nearest);
        },
        (error) => {
          console.error('Location error:', error);
          alert('Unable to detect location. Please select a branch manually.');
        }
      );
    } else {
      alert('Geolocation is not supported by your browser.');
    }
  };

  const getMapUrl = (branch: Branch) => {
    return `https://www.google.com/maps?q=${branch.coordinates.lat},${branch.coordinates.lng}`;
  };

  const getDirectionsUrl = (branch: Branch) => {
    if (userLocation) {
      return `https://www.google.com/maps/dir/${userLocation.lat},${userLocation.lng}/${branch.coordinates.lat},${branch.coordinates.lng}`;
    }
    return getMapUrl(branch);
  };

  return (
    <div className="min-h-screen bg-dt-black pt-20">
      {/* Header */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="caption-text text-dt-lime mb-2">FIND US</p>
            <h1 className="heading-2 text-white">Our Branches</h1>
          </div>
          <button
            onClick={detectLocation}
            className="btn-secondary"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Find Nearest Branch
          </button>
        </div>
      </div>

      {/* Branches Grid */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Branch Cards */}
          <div className="space-y-4">
            {branches.map((branch) => (
              <div
                key={branch.id}
                onClick={() => setSelectedBranch(branch)}
                className={`p-6 rounded-2xl border cursor-pointer transition-all ${
                  selectedBranch?.id === branch.id
                    ? 'bg-dt-lime/10 border-dt-lime'
                    : 'bg-white/5 border-white/10 hover:border-white/30'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-white">{branch.name}</h3>
                      {branch.isMain && (
                        <span className="px-2 py-0.5 bg-dt-lime text-dt-black text-xs font-semibold rounded">
                          MAIN
                        </span>
                      )}
                    </div>
                    <p className="text-white/60 text-sm">{branch.address}</p>
                  </div>
                  <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-dt-lime" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-white/70">
                    <svg className="w-4 h-4 text-dt-lime" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    {branch.phone}
                  </div>
                  <div className="flex items-center gap-2 text-white/70">
                    <svg className="w-4 h-4 text-dt-lime" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {branch.hours}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 mt-4 pt-4 border-t border-white/10">
                  <a
                    href={`tel:${branch.phone}`}
                    className="flex-1 px-4 py-2 bg-white/5 text-white text-sm font-medium rounded-lg text-center hover:bg-white/10 transition-colors"
                  >
                    Call
                  </a>
                  <a
                    href={`https://wa.me/${branch.whatsapp.replace(/\+/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-2 bg-green-500/20 text-green-400 text-sm font-medium rounded-lg text-center hover:bg-green-500/30 transition-colors"
                  >
                    WhatsApp
                  </a>
                  <a
                    href={getDirectionsUrl(branch)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-2 bg-dt-lime text-dt-black text-sm font-medium rounded-lg text-center hover:bg-dt-lime-dark transition-colors"
                  >
                    Directions
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Map / Selected Branch Details */}
          <div className="lg:sticky lg:top-24 h-fit">
            {selectedBranch ? (
              <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                {/* Map Placeholder */}
                <div className="aspect-video bg-dt-black-light relative">
                  <iframe
                    src={`https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d15959.!2d${selectedBranch.coordinates.lng}!3d${selectedBranch.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sug!4v1`}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`${selectedBranch.name} location`}
                  />
                </div>

                <div className="p-6">
                  <h3 className="font-semibold text-white text-lg mb-4">{selectedBranch.name}</h3>
                  
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-dt-lime flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="text-white/70">{selectedBranch.address}</span>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-dt-lime flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <a href={`tel:${selectedBranch.phone}`} className="text-white/70 hover:text-dt-lime transition-colors">
                        {selectedBranch.phone}
                      </a>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-dt-lime flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <a href={`mailto:${selectedBranch.email}`} className="text-white/70 hover:text-dt-lime transition-colors">
                        {selectedBranch.email}
                      </a>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-dt-lime flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-white/70">{selectedBranch.hours}</span>
                    </div>
                  </div>

                  <a
                    href={getDirectionsUrl(selectedBranch)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full mt-6"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0121 18.382V7.618a1 1 0 01-.806-.984A1 1 0 0121 7.618V18.382a1 1 0 01-.447.894L15 21m0-13l-6-3m6 3V7m0 13V7" />
                    </svg>
                    Get Directions
                  </a>
                </div>
              </div>
            ) : (
              <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-dt-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Select a Branch</h3>
                <p className="text-white/60">Click on a branch card to view details and directions</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Branches;
