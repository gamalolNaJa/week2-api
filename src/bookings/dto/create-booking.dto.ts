// src/bookings/dto/create-booking.dto.ts
import { IsIn, IsInt, IsString, Length, Matches, Max, Min } from 'class-validator';
import type { MeetingRoom } from '../bookings.data.js';

export const MEETING_ROOMS: MeetingRoom[] = ['R301', 'R302', 'R401', 'R402'];
export const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export class CreateBookingDto {
  @IsIn(MEETING_ROOMS)
  room!: MeetingRoom;

  @IsString()
  @Length(1, 80)
  bookedBy!: string;

  @IsString()
  @Matches(DATE_REGEX, { message: 'date must be in YYYY-MM-DD format' })
  date!: string;

  @IsInt()
  @Min(8)
  @Max(18)
  startHour!: number;

  @IsInt()
  @Min(1)
  @Max(4)
  hours!: number;
}