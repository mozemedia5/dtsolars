import type { Service } from '@/types';

export const services: Service[] = [
  {
    id: 'service-installation',
    name: 'Solar Installation',
    description: 'Professional installation of solar systems for homes and businesses. Our certified technicians ensure safe, efficient setup with full warranty coverage.',
    icon: 'Sun',
    features: [
      'Site assessment and system design',
      'Professional mounting and wiring',
      'Battery and inverter setup',
      'System testing and commissioning',
      'User training and handover',
      '1-year installation warranty'
    ],
    price: 'From 150,000 UGX'
  },
  {
    id: 'service-cctv-install',
    name: 'CCTV Installation',
    description: 'Expert CCTV camera installation with optimal placement for maximum coverage. We handle everything from wiring to app configuration.',
    icon: 'Camera',
    features: [
      'Security assessment',
      'Strategic camera placement',
      'Professional cabling',
      'DVR/NVR configuration',
      'Mobile app setup',
      'Remote viewing training'
    ],
    price: 'From 200,000 UGX'
  },
  {
    id: 'service-pump-install',
    name: 'Water Pump Installation',
    description: 'Complete solar water pump installation for irrigation and domestic water supply. From borehole to tank, we do it all.',
    icon: 'Droplets',
    features: [
      'Water source assessment',
      'Pump sizing and selection',
      'Solar panel mounting',
      'Pipeline installation',
      'Tank and controller setup',
      'Performance testing'
    ],
    price: 'From 300,000 UGX'
  },
  {
    id: 'service-maintenance',
    name: 'Maintenance & Checkups',
    description: 'Regular maintenance services to keep your systems running at peak performance. Preventive care extends equipment life.',
    icon: 'Wrench',
    features: [
      'Solar panel cleaning',
      'Battery health check',
      'Wiring inspection',
      'Connection tightening',
      'Performance monitoring',
      'Maintenance reports'
    ],
    price: 'From 50,000 UGX'
  },
  {
    id: 'service-monitoring',
    name: 'Remote Monitoring',
    description: '24/7 monitoring services for your CCTV and solar systems. Get alerts and reports on system performance and security events.',
    icon: 'Monitor',
    features: [
      'Real-time system monitoring',
      'Motion alert notifications',
      'Performance analytics',
      'Monthly reports',
      'Technical support',
      'Emergency response'
    ],
    price: 'From 30,000 UGX/month'
  },
  {
    id: 'service-consultation',
    name: 'Free Consultation',
    description: 'Not sure what you need? Book a free consultation with our experts. We will assess your needs and recommend the best solution.',
    icon: 'MessageCircle',
    features: [
      'Power needs assessment',
      'Site evaluation',
      'System recommendations',
      'Cost estimation',
      'Financing options',
      'No obligation quote'
    ],
    price: 'Free'
  }
];

export const getServiceById = (id: string) => {
  return services.find(service => service.id === id);
};
