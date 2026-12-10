export type EquipmentType = 'camera' | 'laptop' | 'sensor' | 'projector';
export type EquipmentStatus = 'available' | 'borrowed' | 'repair';

export interface Equipment {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
}

export const INITIAL_EQUIPMENTS: Equipment[] = [
  { id: 1, name: 'Sony Alpha A7 IV', type: 'camera', status: 'available', pricePerDay: 1200, year: 2565 },
  { id: 2, name: 'MacBook Pro 16 M3', type: 'laptop', status: 'borrowed', pricePerDay: 1500, year: 2567 },
  { id: 3, name: 'Epson EB-X51 Projector', type: 'projector', status: 'available', pricePerDay: 600, year: 2564 },
  { id: 4, name: 'DHT22 Temp & Humidity Sensor', type: 'sensor', status: 'available', pricePerDay: 50, year: 2566 },
  { id: 5, name: 'Canon EOS R6 Mark II', type: 'camera', status: 'repair', pricePerDay: 1100, year: 2566 },
  { id: 6, name: 'Dell XPS 15 9530', type: 'laptop', status: 'available', pricePerDay: 1300, year: 2566 },
  { id: 7, name: 'BenQ TH585 Gaming Projector', type: 'projector', status: 'borrowed', pricePerDay: 750, year: 2565 },
  { id: 8, name: 'Ultrasonic Distance Sensor HC-SR04', type: 'sensor', status: 'available', pricePerDay: 30, year: 2563 },
  { id: 9, name: 'Lenovo ThinkPad X1 Carbon', type: 'laptop', status: 'available', pricePerDay: 1000, year: 2565 },
  { id: 10, name: 'GoPro HERO12 Black', type: 'camera', status: 'available', pricePerDay: 450, year: 2567 },
];