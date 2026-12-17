export type EquipmentType = 'camera' | 'laptop' | 'sensor' | 'projector';
export type EquipmentStatus = 'available' | 'borrowed' | 'repair';

export interface Equipment {
  id: number;
  name: string;
  category: string;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
}

export const INITIAL_EQUIPMENTS: Equipment[] = [
  { id: 1, name: 'Sony Alpha A7 IV', category: 'camera', status: 'available', pricePerDay: 1200, year: 2565 },
  { id: 2, name: 'MacBook Pro 16 M3', category: 'laptop', status: 'borrowed', pricePerDay: 1500, year: 2567 },
  { id: 3, name: 'Epson EB-X51 Projector', category: 'projector', status: 'available', pricePerDay: 600, year: 2564 },
  { id: 4, name: 'DHT22 Temp & Humidity Sensor', category: 'sensor', status: 'available', pricePerDay: 50, year: 2566 },
  { id: 5, name: 'Canon EOS R6 Mark II', category: 'camera', status: 'repair', pricePerDay: 1100, year: 2566 },
  { id: 6, name: 'Dell XPS 15 9530', category: 'laptop', status: 'available', pricePerDay: 1300, year: 2566 },
  { id: 7, name: 'BenQ TH585 Gaming Projector', category: 'projector', status: 'borrowed', pricePerDay: 750, year: 2565 },
  { id: 8, name: 'Ultrasonic Distance Sensor HC-SR04', category: 'sensor', status: 'available', pricePerDay: 30, year: 2563 },
  { id: 9, name: 'Lenovo ThinkPad X1 Carbon', category: 'laptop', status: 'available', pricePerDay: 1000, year: 2565 },
  { id: 10, name: 'GoPro HERO12 Black', category: 'camera', status: 'available', pricePerDay: 450, year: 2567 },
];