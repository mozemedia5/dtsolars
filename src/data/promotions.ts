import type { Promotion } from '@/types';

export const promotions: Promotion[] = [
  {
    id: 'promo-1',
    title: 'New Year Solar Sale',
    description: 'Get up to 20% off on all solar kits this January. Power your home for less!',
    image: '/promotions/solar-sale.jpg',
    discount: 'Up to 20% OFF',
    validFrom: '2025-01-01',
    validTo: '2025-01-31',
    isActive: true,
    productIds: ['solar-kit-2light', 'solar-kit-4light', 'solar-kit-10light']
  },
  {
    id: 'promo-2',
    title: 'CCTV Security Bundle',
    description: 'Buy any 4-camera kit and get 1 additional camera FREE. Secure your property today!',
    image: '/promotions/cctv-bundle.jpg',
    discount: 'FREE Camera',
    validFrom: '2025-01-15',
    validTo: '2025-02-15',
    isActive: true,
    productIds: ['cctv-kit-4cam']
  },
  {
    id: 'promo-3',
    title: 'Solar Pump Special',
    description: 'Free installation on all solar water pumps. Save up to 300,000 UGX!',
    image: '/promotions/pump-special.jpg',
    discount: 'FREE Installation',
    validFrom: '2025-02-01',
    validTo: '2025-02-28',
    isActive: true,
    productIds: ['pump-solar-1hp', 'pump-solar-2hp']
  },
  {
    id: 'promo-4',
    title: 'Battery Upgrade Deal',
    description: 'Trade in your old battery and get 15% off a new 200Ah deep cycle battery.',
    image: '/promotions/battery-deal.jpg',
    discount: '15% OFF',
    validFrom: '2025-01-20',
    validTo: '2025-03-01',
    isActive: true,
    productIds: ['battery-200ah']
  },
  {
    id: 'promo-5',
    title: 'Smart Home Package',
    description: 'Complete smart home setup with 32" Smart TV, solar system, and 2 CCTV cameras at a special bundle price.',
    image: '/promotions/smart-home.jpg',
    discount: 'Bundle Price',
    validFrom: '2025-02-01',
    validTo: '2025-03-15',
    isActive: true,
    productIds: ['tv-32-smart', 'solar-kit-4light', 'cctv-kit-2cam']
  }
];

export const getActivePromotions = () => {
  const now = new Date().toISOString();
  return promotions.filter(promo => 
    promo.isActive && 
    promo.validFrom <= now && 
    promo.validTo >= now
  );
};

export const getPromotionById = (id: string) => {
  return promotions.find(promo => promo.id === id);
};

export const getPromotionsForProduct = (productId: string) => {
  return promotions.filter(promo => 
    promo.productIds?.includes(productId) &&
    promo.isActive
  );
};
