import type { Product } from '@/types';

export const products: Product[] = [
  // Solar Kits
  {
    id: 'solar-kit-2light',
    name: '2-Light Solar System',
    category: 'solar-kits',
    description: 'Perfect starter kit with 2 LED lights, solar panel, and battery. Ideal for small rooms and outdoor lighting.',
    price: 195000,
    image: '/products/solar-2light.jpg',
    images: ['/products/solar-2light.jpg'],
    features: [
      '2 bright LED bulbs',
      '10W solar panel',
      '6+ hours backup',
      'Mobile charging port',
      'Easy installation'
    ],
    inStock: true,
    rating: 4.5,
    reviewCount: 128,
    isFeatured: true
  },
  {
    id: 'solar-kit-4light',
    name: '4-Light Solar System',
    category: 'solar-kits',
    description: 'Complete home lighting solution with 4 LED lights, larger solar panel, and extended battery life.',
    price: 350000,
    image: '/products/solar-4light.jpg',
    images: ['/products/solar-4light.jpg'],
    features: [
      '4 ultra-bright LED bulbs',
      '20W solar panel',
      '8+ hours backup',
      'Multiple charging ports',
      'Indoor/outdoor use'
    ],
    inStock: true,
    rating: 4.7,
    reviewCount: 95,
    isFeatured: true
  },
  {
    id: 'solar-kit-10light',
    name: '10-Light Solar System',
    category: 'solar-kits',
    description: 'Full house lighting system with 10 LED lights, powerful solar panel, and large battery capacity.',
    price: 750000,
    image: '/products/solar-10light.jpg',
    images: ['/products/solar-10light.jpg'],
    features: [
      '10 high-brightness LED bulbs',
      '50W solar panel',
      '12+ hours backup',
      'USB charging ports',
      'Expandable system'
    ],
    inStock: true,
    rating: 4.8,
    reviewCount: 67,
    isFeatured: true
  },
  {
    id: 'solar-kit-tv',
    name: 'Solar TV + Lights System',
    category: 'solar-kits',
    description: 'Power your TV and lights with solar energy. Includes 24" TV, lights, and complete solar setup.',
    price: 1200000,
    image: '/products/solar-tv.jpg',
    images: ['/products/solar-tv.jpg'],
    features: [
      '24" LED TV included',
      '4 LED bulbs',
      '80W solar panel',
      'Large battery bank',
      '8+ hours runtime'
    ],
    inStock: true,
    rating: 4.6,
    reviewCount: 43,
    isNew: true
  },
  {
    id: 'solar-kit-radio',
    name: 'Solar Radio + Entertainment',
    category: 'solar-kits',
    description: 'Solar-powered radio system with DVD player and subwoofer for entertainment anywhere.',
    price: 450000,
    image: '/products/solar-radio.jpg',
    images: ['/products/solar-radio.jpg'],
    features: [
      'FM/AM radio',
      'DVD player',
      'Subwoofer speaker',
      '15W solar panel',
      '6+ hours playback'
    ],
    inStock: true,
    rating: 4.4,
    reviewCount: 56
  },
  {
    id: 'solar-kit-iron',
    name: 'Solar Iron + High-Watt System',
    category: 'solar-kits',
    description: 'High-power solar system capable of running electric iron and other high-wattage appliances.',
    price: 1500000,
    image: '/products/solar-iron.jpg',
    images: ['/products/solar-iron.jpg'],
    features: [
      'Electric iron included',
      '100W solar panel',
      'Large inverter',
      'Deep cycle battery',
      'Multiple outlets'
    ],
    inStock: true,
    rating: 4.7,
    reviewCount: 34
  },

  // Batteries & Inverters
  {
    id: 'battery-100ah',
    name: '100Ah Deep Cycle Battery',
    category: 'batteries-inverters',
    description: 'High-quality deep cycle battery for solar systems. Long-lasting and maintenance-free.',
    price: 450000,
    image: '/products/battery-100ah.jpg',
    images: ['/products/battery-100ah.jpg'],
    features: [
      '100Ah capacity',
      'Deep cycle design',
      'Maintenance-free',
      '2-year warranty',
      'Sealed lead-acid'
    ],
    inStock: true,
    rating: 4.6,
    reviewCount: 89,
    isFeatured: true
  },
  {
    id: 'battery-200ah',
    name: '200Ah Deep Cycle Battery',
    category: 'batteries-inverters',
    description: 'Large capacity battery for extended backup power. Perfect for homes and businesses.',
    price: 850000,
    image: '/products/battery-200ah.jpg',
    images: ['/products/battery-200ah.jpg'],
    features: [
      '200Ah capacity',
      'Extended backup',
      'Deep cycle',
      '2-year warranty',
      'Tough construction'
    ],
    inStock: true,
    rating: 4.8,
    reviewCount: 67
  },
  {
    id: 'inverter-1kva',
    name: '1KVA Pure Sine Wave Inverter',
    category: 'batteries-inverters',
    description: 'Reliable pure sine wave inverter for clean power output. Protects your electronics.',
    price: 550000,
    image: '/products/inverter-1kva.jpg',
    images: ['/products/inverter-1kva.jpg'],
    features: [
      '1000VA capacity',
      'Pure sine wave',
      'Overload protection',
      'LCD display',
      '1-year warranty'
    ],
    inStock: true,
    rating: 4.5,
    reviewCount: 78
  },
  {
    id: 'inverter-2kva',
    name: '2KVA Pure Sine Wave Inverter',
    category: 'batteries-inverters',
    description: 'High-capacity inverter for running multiple appliances simultaneously.',
    price: 950000,
    image: '/products/inverter-2kva.jpg',
    images: ['/products/inverter-2kva.jpg'],
    features: [
      '2000VA capacity',
      'Pure sine wave',
      'Multiple outlets',
      'Smart cooling',
      '1-year warranty'
    ],
    inStock: true,
    rating: 4.7,
    reviewCount: 45
  },
  {
    id: 'controller-30a',
    name: '30A MPPT Charge Controller',
    category: 'batteries-inverters',
    description: 'Advanced MPPT charge controller for maximum solar panel efficiency.',
    price: 280000,
    image: '/products/controller-30a.jpg',
    images: ['/products/controller-30a.jpg'],
    features: [
      '30A capacity',
      'MPPT technology',
      'LCD display',
      'Multiple protections',
      'USB charging port'
    ],
    inStock: true,
    rating: 4.6,
    reviewCount: 52
  },

  // CCTV Cameras
  {
    id: 'cctv-kit-2cam',
    name: '2-Camera DVR Kit',
    category: 'cctv-cameras',
    description: 'Complete 2-camera surveillance system with DVR recorder and all accessories.',
    price: 450000,
    image: '/products/cctv-2cam.jpg',
    images: ['/products/cctv-2cam.jpg'],
    features: [
      '2 HD cameras',
      '4-channel DVR',
      '1TB hard drive',
      'Night vision',
      'Mobile app access'
    ],
    inStock: true,
    rating: 4.5,
    reviewCount: 112,
    isFeatured: true
  },
  {
    id: 'cctv-kit-4cam',
    name: '4-Camera DVR Kit',
    category: 'cctv-cameras',
    description: 'Professional 4-camera security system for complete home or business coverage.',
    price: 750000,
    originalPrice: 850000,
    image: '/products/cctv-4cam.jpg',
    images: ['/products/cctv-4cam.jpg'],
    features: [
      '4 HD cameras',
      '8-channel DVR',
      '2TB hard drive',
      'Night vision 30m',
      'Remote viewing'
    ],
    inStock: true,
    rating: 4.7,
    reviewCount: 89,
    isFeatured: true
  },
  {
    id: 'cctv-kit-8cam',
    name: '8-Camera DVR Kit',
    category: 'cctv-cameras',
    description: 'Enterprise-grade 8-camera system for large properties and businesses.',
    price: 1200000,
    image: '/products/cctv-8cam.jpg',
    images: ['/products/cctv-8cam.jpg'],
    features: [
      '8 HD cameras',
      '16-channel DVR',
      '4TB hard drive',
      'Advanced analytics',
      'Professional install'
    ],
    inStock: true,
    rating: 4.8,
    reviewCount: 56
  },
  {
    id: 'cctv-solar-bulb',
    name: 'Solar Bulb Camera',
    category: 'cctv-cameras',
    description: 'Innovative solar-powered bulb camera. Easy installation, no wiring needed.',
    price: 245000,
    image: '/products/cctv-solar-bulb.jpg',
    images: ['/products/cctv-solar-bulb.jpg'],
    features: [
      'Solar powered',
      'WiFi connected',
      'Motion detection',
      'Two-way audio',
      'Cloud storage option'
    ],
    inStock: true,
    rating: 4.4,
    reviewCount: 134,
    isNew: true,
    isFeatured: true
  },
  {
    id: 'cctv-wireless-pt',
    name: 'Wireless PTZ Camera Kit',
    category: 'cctv-cameras',
    description: 'Pan-tilt-zoom wireless cameras with full remote control via mobile app.',
    price: 550000,
    image: '/products/cctv-ptz.jpg',
    images: ['/products/cctv-ptz.jpg'],
    features: [
      '360° pan & tilt',
      '4x zoom',
      'WiFi connected',
      'Night vision',
      'Motion tracking'
    ],
    inStock: true,
    rating: 4.6,
    reviewCount: 78
  },
  {
    id: 'cctv-addon',
    name: 'Add-On HD Camera',
    category: 'cctv-cameras',
    description: 'Additional HD camera to expand your existing CCTV system.',
    price: 125000,
    image: '/products/cctv-addon.jpg',
    images: ['/products/cctv-addon.jpg'],
    features: [
      '1080p HD',
      'Night vision',
      'Weatherproof',
      'Easy add-on',
      'Universal compatibility'
    ],
    inStock: true,
    rating: 4.5,
    reviewCount: 203
  },

  // Water Pumps
  {
    id: 'pump-solar-1hp',
    name: '1HP Solar Water Pump',
    category: 'water-pumps',
    description: 'Efficient solar-powered water pump for irrigation and domestic use.',
    price: 850000,
    image: '/products/pump-1hp.jpg',
    images: ['/products/pump-1hp.jpg'],
    features: [
      '1HP motor',
      'Solar powered',
      '50m head',
      'Submersible',
      '5-year warranty'
    ],
    inStock: true,
    rating: 4.7,
    reviewCount: 45,
    isFeatured: true
  },
  {
    id: 'pump-solar-2hp',
    name: '2HP Solar Water Pump',
    category: 'water-pumps',
    description: 'High-capacity solar pump for large-scale irrigation and commercial use.',
    price: 1500000,
    image: '/products/pump-2hp.jpg',
    images: ['/products/pump-2hp.jpg'],
    features: [
      '2HP motor',
      'High flow rate',
      '80m head',
      'Stainless steel',
      '5-year warranty'
    ],
    inStock: true,
    rating: 4.8,
    reviewCount: 32
  },
  {
    id: 'heater-solar-100l',
    name: '100L Solar Water Heater',
    category: 'water-pumps',
    description: 'Energy-efficient solar water heater for homes and small businesses.',
    price: 1200000,
    image: '/products/heater-100l.jpg',
    images: ['/products/heater-100l.jpg'],
    features: [
      '100L capacity',
      'Vacuum tubes',
      'Stainless tank',
      'Electric backup',
      '5-year warranty'
    ],
    inStock: true,
    rating: 4.6,
    reviewCount: 28
  },
  {
    id: 'heater-solar-200l',
    name: '200L Solar Water Heater',
    category: 'water-pumps',
    description: 'Large capacity solar water heater for families and commercial use.',
    price: 1800000,
    image: '/products/heater-200l.jpg',
    images: ['/products/heater-200l.jpg'],
    features: [
      '200L capacity',
      'High-efficiency tubes',
      'Insulated tank',
      'Temperature control',
      '5-year warranty'
    ],
    inStock: true,
    rating: 4.7,
    reviewCount: 19
  },

  // Home Electronics
  {
    id: 'tv-24-led',
    name: '24" LED TV',
    category: 'home-electronics',
    description: 'Compact 24-inch LED TV perfect for bedrooms and small spaces.',
    price: 350000,
    image: '/products/tv-24.jpg',
    images: ['/products/tv-24.jpg'],
    features: [
      '24" HD display',
      'USB playback',
      'HDMI input',
      'Energy efficient',
      '1-year warranty'
    ],
    inStock: true,
    rating: 4.4,
    reviewCount: 87
  },
  {
    id: 'tv-32-smart',
    name: '32" Smart LED TV',
    category: 'home-electronics',
    description: 'Smart TV with built-in apps and WiFi connectivity.',
    price: 650000,
    image: '/products/tv-32.jpg',
    images: ['/products/tv-32.jpg'],
    features: [
      '32" Full HD',
      'Android Smart TV',
      'WiFi built-in',
      'Screen mirroring',
      '2-year warranty'
    ],
    inStock: true,
    rating: 4.6,
    reviewCount: 156,
    isFeatured: true
  },
  {
    id: 'fridge-120l',
    name: '120L Solar Fridge',
    category: 'home-electronics',
    description: 'Energy-efficient refrigerator designed for solar power systems.',
    price: 950000,
    image: '/products/fridge-120l.jpg',
    images: ['/products/fridge-120l.jpg'],
    features: [
      '120L capacity',
      'Low power consumption',
      'Solar compatible',
      'Freezer compartment',
      '2-year warranty'
    ],
    inStock: true,
    rating: 4.5,
    reviewCount: 43
  },
  {
    id: 'radio-digital',
    name: 'Digital FM Radio',
    category: 'home-electronics',
    description: 'Portable digital FM radio with USB and SD card playback.',
    price: 85000,
    image: '/products/radio-digital.jpg',
    images: ['/products/radio-digital.jpg'],
    features: [
      'FM/AM radio',
      'USB playback',
      'SD card slot',
      'Rechargeable battery',
      'Portable design'
    ],
    inStock: true,
    rating: 4.3,
    reviewCount: 234
  },
  {
    id: 'dvd-player',
    name: 'DVD Player with USB',
    category: 'home-electronics',
    description: 'Compact DVD player with USB playback and HDMI output.',
    price: 125000,
    image: '/products/dvd-player.jpg',
    images: ['/products/dvd-player.jpg'],
    features: [
      'DVD/CD playback',
      'USB input',
      'HDMI output',
      'Remote control',
      '1-year warranty'
    ],
    inStock: true,
    rating: 4.2,
    reviewCount: 167
  }
];

export const getProductById = (id: string) => {
  return products.find(product => product.id === id);
};

export const getProductsByCategory = (category: string) => {
  return products.filter(product => product.category === category);
};

export const getFeaturedProducts = () => {
  return products.filter(product => product.isFeatured);
};

export const getNewProducts = () => {
  return products.filter(product => product.isNew);
};

export const categoryLabels: Record<string, string> = {
  'solar-kits': 'Solar Kits',
  'batteries-inverters': 'Batteries & Inverters',
  'cctv-cameras': 'CCTV Cameras',
  'water-pumps': 'Water Pumps & Heaters',
  'home-electronics': 'Home Electronics'
};

export const categoryImages: Record<string, string> = {
  'solar-kits': '/categories/solar-kits.jpg',
  'batteries-inverters': '/categories/batteries.jpg',
  'cctv-cameras': '/categories/cctv.jpg',
  'water-pumps': '/categories/pumps.jpg',
  'home-electronics': '/categories/electronics.jpg'
};
