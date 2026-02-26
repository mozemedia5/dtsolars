import type { FAQ } from '@/types';

export const faqs: FAQ[] = [
  {
    id: 'faq-1',
    question: 'How do solar panels work?',
    answer: 'Solar panels convert sunlight into electricity using photovoltaic cells. When sunlight hits the panels, it creates an electric current that is then converted to usable power for your home or business. Our solar kits include everything you need: panels, battery, charge controller, and lights.',
    category: 'solar'
  },
  {
    id: 'faq-2',
    question: 'What size solar system do I need?',
    answer: 'The size depends on your power needs. A 2-light system is perfect for basic lighting, while a 10-light system can power an entire home. For TVs, fridges, and other appliances, we recommend our high-wattage systems. Contact us for a free consultation to determine the best fit.',
    category: 'solar'
  },
  {
    id: 'faq-3',
    question: 'How long do solar batteries last?',
    answer: 'Our deep cycle batteries typically last 3-5 years with proper maintenance. We offer a 2-year warranty on all batteries and provide maintenance services to extend their lifespan.',
    category: 'solar'
  },
  {
    id: 'faq-4',
    question: 'Can I install CCTV cameras myself?',
    answer: 'While our CCTV kits are designed for DIY installation, we recommend professional installation for optimal performance. Our technicians ensure proper camera placement, wiring, and system configuration for maximum security coverage.',
    category: 'cctv'
  },
  {
    id: 'faq-5',
    question: 'Can I view my CCTV cameras remotely?',
    answer: 'Yes! All our DVR and NVR systems come with mobile app support. You can view live footage, playback recordings, and receive motion alerts from anywhere in the world using your smartphone.',
    category: 'cctv'
  },
  {
    id: 'faq-6',
    question: 'What is the difference between DVR and NVR?',
    answer: 'DVR (Digital Video Recorder) works with analog cameras using coaxial cables. NVR (Network Video Recorder) works with IP cameras over Ethernet. NVR systems generally offer higher resolution and more advanced features.',
    category: 'cctv'
  },
  {
    id: 'faq-7',
    question: 'Where are your branches located?',
    answer: 'We have 4 branches across Uganda: Nansana (Main Branch in Wakiso), Masaka (Central Uganda), Nakifuma (Mukono), and Kayunga/Bbaale (Kayunga District). All branches are open Monday to Saturday, 8am to 6pm.',
    category: 'branches'
  },
  {
    id: 'faq-8',
    question: 'Do you offer delivery?',
    answer: 'Yes, we offer delivery within Uganda for all our products. Delivery fees vary based on location. We also provide free delivery for large orders within Kampala and surrounding areas.',
    category: 'delivery'
  },
  {
    id: 'faq-9',
    question: 'How do pre-orders work?',
    answer: 'You can place a pre-order through our website or by visiting any branch. We will contact you to confirm availability and arrange pickup or delivery. Pre-orders help us ensure your product is reserved and ready.',
    category: 'orders'
  },
  {
    id: 'faq-10',
    question: 'What payment methods do you accept?',
    answer: 'We accept cash, mobile money (MTN Mobile Money, Airtel Money), and bank transfers. For large purchases, we also offer installment plans. Contact us for more details.',
    category: 'payments'
  },
  {
    id: 'faq-11',
    question: 'Do you provide installation services?',
    answer: 'Yes, we offer professional installation for all our products including solar systems, CCTV cameras, and water pumps. Our certified technicians ensure safe and proper installation with warranty coverage.',
    category: 'services'
  },
  {
    id: 'faq-12',
    question: 'What warranties do you offer?',
    answer: 'We offer warranties on all products: 1-2 years on electronics, 2 years on batteries, and 5 years on solar panels and water pumps. Our warranties cover manufacturing defects and normal use.',
    category: 'services'
  },
  {
    id: 'faq-13',
    question: 'How do I maintain my solar system?',
    answer: 'Regular maintenance includes cleaning solar panels monthly, checking battery water levels (for lead-acid batteries), and ensuring connections are tight. We offer annual maintenance packages for hassle-free upkeep.',
    category: 'solar'
  },
  {
    id: 'faq-14',
    question: 'Can I expand my solar system later?',
    answer: 'Absolutely! Our solar systems are modular and designed for expansion. You can add more panels, batteries, or lights as your power needs grow. Contact us for upgrade options.',
    category: 'solar'
  },
  {
    id: 'faq-15',
    question: 'Do solar water pumps work on cloudy days?',
    answer: 'Yes, solar pumps work on cloudy days but at reduced capacity. We recommend sizing your system appropriately or adding battery backup for consistent water supply during low sunlight periods.',
    category: 'water-pumps'
  }
];

export const getFAQsByCategory = (category: string) => {
  return faqs.filter(faq => faq.category === category);
};

export const categoryLabels: Record<string, string> = {
  'solar': 'Solar Systems',
  'cctv': 'CCTV Cameras',
  'branches': 'Branch Locations',
  'delivery': 'Delivery',
  'orders': 'Pre-orders',
  'payments': 'Payments',
  'services': 'Services',
  'water-pumps': 'Water Pumps'
};
