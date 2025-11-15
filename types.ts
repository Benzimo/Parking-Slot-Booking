export enum ParkingSpotStatus {
  Available = 'Available',
  Occupied = 'Occupied',
  Reserved = 'Reserved',
}

export enum ParkingAreaType {
  Urban = 'Urban',
  Campus = 'Campus',
  Tourist = 'Tourist',
}

export interface ParkingSpot {
  id: string;
  status: ParkingSpotStatus;
}

export interface ParkingArea {
  id: string;
  name: string;
  address: string;
  type: ParkingAreaType;
  location: {
    lat: number;
    lng: number;
  };
  spots: ParkingSpot[];
}