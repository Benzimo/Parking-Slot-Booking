import { ParkingArea, ParkingAreaType, ParkingSpotStatus } from './types';

const generateSpots = (count: number): { id: string; status: ParkingSpotStatus }[] => {
  const statuses = [ParkingSpotStatus.Available, ParkingSpotStatus.Occupied];
  return Array.from({ length: count }, (_, i) => ({
    id: `spot-${i + 1}`,
    status: statuses[Math.floor(Math.random() * statuses.length)],
  }));
};

export const PARKING_AREAS: ParkingArea[] = [
  {
    id: 'pa-1',
    name: 'Downtown Metro Garage',
    address: '123 Main St, Metropolis',
    type: ParkingAreaType.Urban,
    location: { lat: 37.7749, lng: -122.4194 },
    spots: generateSpots(50),
  },
  {
    id: 'pa-2',
    name: 'Central City Plaza',
    address: '456 Central Ave, Metropolis',
    type: ParkingAreaType.Urban,
    location: { lat: 37.7850, lng: -122.4065 },
    spots: generateSpots(75),
  },
  {
    id: 'pa-3',
    name: 'Oakwood University Lot A',
    address: '789 College Rd, University Town',
    type: ParkingAreaType.Campus,
    location: { lat: 37.8719, lng: -122.2585 },
    spots: generateSpots(120),
  },
  {
    id: 'pa-4',
    name: 'Tech Institute Library Lot',
    address: '101 University Dr, University Town',
    type: ParkingAreaType.Campus,
    location: { lat: 37.8750, lng: -122.2610 },
    spots: generateSpots(60),
  },
  {
    id: 'pa-5',
    name: 'Seaside Pier Parking',
    address: '202 Ocean View, Tourist City',
    type: ParkingAreaType.Tourist,
    location: { lat: 37.8080, lng: -122.4177 },
    spots: generateSpots(200),
  },
  {
    id: 'pa-6',
    name: 'Historic Old Town Lot',
    address: '303 History Ln, Tourist City',
    type: ParkingAreaType.Tourist,
    location: { lat: 37.7987, lng: -122.4075 },
    spots: generateSpots(80),
  },
  {
    id: 'pa-7',
    name: 'Riverfront Park & Ride',
    address: '555 River Walk, Metropolis',
    type: ParkingAreaType.Urban,
    location: { lat: 37.7942, lng: -122.3956 },
    spots: generateSpots(150),
  },
];