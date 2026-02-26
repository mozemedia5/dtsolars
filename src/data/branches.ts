import type { Branch } from '@/types';

export const branches: Branch[] = [
  {
    id: 'nansana',
    name: 'Nansana Branch',
    location: 'Nansana, Wakiso',
    address: 'Nansana, Wakiso, Uganda',
    phone: '+256 751 800773',
    whatsapp: '+256 751 800773',
    email: 'dtsolarandcctvcameras@gmail.com',
    hours: 'Mon - Sat: 8:00 AM - 6:00 PM',
    coordinates: {
      lat: 0.3636,
      lng: 32.5286
    },
    isMain: true
  },
  {
    id: 'masaka',
    name: 'Masaka Branch',
    location: 'Masaka, Central Uganda',
    address: 'Masaka, Uganda',
    phone: '+256 753 094406',
    whatsapp: '+256 753 094406',
    email: 'dtsolarandcctvcameras@gmail.com',
    hours: 'Mon - Sat: 8:00 AM - 6:00 PM',
    coordinates: {
      lat: -0.3333,
      lng: 31.7333
    }
  },
  {
    id: 'nakifuma',
    name: 'Nakifuma Branch',
    location: 'Nakifuma, Mukono',
    address: 'Nakifuma, Mukono, Uganda',
    phone: '+256 774 094406',
    whatsapp: '+256 774 094406',
    email: 'dtsolarandcctvcameras@gmail.com',
    hours: 'Mon - Sat: 8:00 AM - 6:00 PM',
    coordinates: {
      lat: 0.3500,
      lng: 32.7500
    }
  },
  {
    id: 'kayunga',
    name: 'Kayunga/Bbaale Branch',
    location: 'Kayunga District',
    address: 'Kayunga/Bbaale, Uganda',
    phone: '+256 774 094406',
    whatsapp: '+256 774 094406',
    email: 'dtsolarandcctvcameras@gmail.com',
    hours: 'Mon - Sat: 8:00 AM - 6:00 PM',
    coordinates: {
      lat: 0.9167,
      lng: 32.9167
    }
  }
];

export const getBranchById = (id: string): Branch | undefined => {
  return branches.find(branch => branch.id === id);
};

export const getMainBranch = (): Branch => {
  return branches.find(branch => branch.isMain) || branches[0];
};

export const getNearestBranch = (lat: number, lng: number): Branch => {
  let nearest = branches[0];
  let minDistance = Infinity;

  branches.forEach(branch => {
    const distance = Math.sqrt(
      Math.pow(branch.coordinates.lat - lat, 2) +
      Math.pow(branch.coordinates.lng - lng, 2)
    );
    if (distance < minDistance) {
      minDistance = distance;
      nearest = branch;
    }
  });

  return nearest;
};
