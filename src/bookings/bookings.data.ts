export type MeetingRoom = 'R301' | 'R302' | 'R401' | 'R402';

export interface BookingItem {
  id: number;
  room: MeetingRoom;
  bookedBy: string;
  date: string; // YYYY-MM-DD
  startHour: number; // 8..18
  hours: number; // 1..4
}

export const INITIAL_BOOKINGS: BookingItem[] = [
  { id: 1, room: 'R301', bookedBy: 'Somchai Prasert', date: '2026-12-11', startHour: 9, hours: 2 },
  { id: 2, room: 'R302', bookedBy: 'Suda Jaidee', date: '2026-12-11', startHour: 13, hours: 1 },
  { id: 3, room: 'R401', bookedBy: 'Anan Wong', date: '2026-12-12', startHour: 10, hours: 3 },
  { id: 4, room: 'R402', bookedBy: 'Nattapong Kim', date: '2026-12-12', startHour: 14, hours: 2 },
  { id: 5, room: 'R301', bookedBy: 'pimchanok sri', date: '2026-12-13', startHour: 8, hours: 2 },
  { id: 6, room: 'R302', bookedBy: 'Kittisak Phan', date: '2026-12-13', startHour: 15, hours: 1 },
  { id: 7, room: 'R401', bookedBy: 'Waraporn Dee', date: '2026-12-14', startHour: 11, hours: 2 },
  { id: 8, room: 'R402', bookedBy: 'Thanawat Rung', date: '2026-12-14', startHour: 16, hours: 2 },
  { id: 9, room: 'R301', bookedBy: 'Arisa Mook', date: '2026-12-15', startHour: 9, hours: 4 },
  { id: 10, room: 'R401', bookedBy: 'Chaiwat Boon', date: '2026-12-15', startHour: 17, hours: 1 },
];