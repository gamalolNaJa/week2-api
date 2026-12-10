import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { BookingItem, INITIAL_BOOKINGS } from './bookings.data.js';
import { CreateBookingDto, DATE_REGEX, MEETING_ROOMS } from './dto/create-booking.dto.js';
import { QueryBookingsDto } from './dto/query-bookings.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

@Injectable()
export class BookingsService {
  private bookings: BookingItem[] = INITIAL_BOOKINGS.map((item) => ({ ...item }));
  private nextId = INITIAL_BOOKINGS.length + 1;

  private parsePositiveInt(raw: string | undefined, defaultValue: number, fieldName: string): number {
    if (raw === undefined || raw === '') {
      return defaultValue;
    }
    if (!/^\d+$/.test(raw)) {
      throw new BadRequestException(`${fieldName} must be a positive integer`);
    }
    const parsed = Number(raw);
    if (!Number.isInteger(parsed)) {
      throw new BadRequestException(`${fieldName} must be an integer`);
    }
    return parsed;
  }

  private validateDateFormat(dateStr: string): void {
    if (!DATE_REGEX.test(dateStr)) {
      throw new BadRequestException('date must match YYYY-MM-DD format');
    }
    const [year, month, day] = dateStr.split('-').map(Number);
    const checkDate = new Date(Date.UTC(year, month - 1, day));
    const isValidCalendarDate =
      checkDate.getUTCFullYear() === year &&
      checkDate.getUTCMonth() === month - 1 &&
      checkDate.getUTCDate() === day;

    if (!isValidCalendarDate) {
      throw new BadRequestException('date is not a valid calendar date in YYYY-MM-DD format');
    }
  }

  findAll(query: QueryBookingsDto) {
    const page = this.parsePositiveInt(query.page, 1, 'page');
    if (page < 1) {
      throw new BadRequestException('page must be greater than or equal to 1');
    }

    const rawLimit = this.parsePositiveInt(query.limit, 10, 'limit');
    if (rawLimit < 1) {
      throw new BadRequestException('limit must be greater than or equal to 1');
    }
    const limit = Math.min(rawLimit, 50);

    if (query.room !== undefined && query.room !== '') {
      if (!MEETING_ROOMS.includes(query.room as (typeof MEETING_ROOMS)[number])) {
        throw new BadRequestException(`room must be one of: ${MEETING_ROOMS.join(', ')}`);
      }
    }

    if (query.date !== undefined && query.date !== '') {
      this.validateDateFormat(query.date);
    }

    let filtered = [...this.bookings];

    if (query.room !== undefined && query.room !== '') {
      filtered = filtered.filter((item) => item.room === query.room);
    }

    if (query.date !== undefined && query.date !== '') {
      filtered = filtered.filter((item) => item.date === query.date);
    }

    const total = filtered.length;
    const totalPages = total === 0 ? 0 : Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const data = filtered.slice(startIndex, startIndex + limit);

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages,
      },
    };
  }

  search(q?: string) {
    const keyword = (q ?? '').trim().toLowerCase();
    if (!keyword) {
      return [...this.bookings];
    }
    return this.bookings.filter((item) => item.bookedBy.toLowerCase().includes(keyword));
  }

  findOne(id: number): BookingItem {
    const found = this.bookings.find((item) => item.id === id);
    if (!found) {
      throw new NotFoundException(`Booking with id ${id} not found`);
    }
    return found;
  }

  create(dto: CreateBookingDto): BookingItem {
    this.validateDateFormat(dto.date);

    const created: BookingItem = {
      id: this.nextId++,
      room: dto.room,
      bookedBy: dto.bookedBy,
      date: dto.date,
      startHour: dto.startHour,
      hours: dto.hours,
    };
    this.bookings.push(created);
    return created;
  }

  update(id: number, dto: UpdateBookingDto): BookingItem {
    const item = this.findOne(id);
    if (dto.date !== undefined) {
      this.validateDateFormat(dto.date);
      item.date = dto.date;
    }
    if (dto.room !== undefined) item.room = dto.room;
    if (dto.bookedBy !== undefined) item.bookedBy = dto.bookedBy;
    if (dto.startHour !== undefined) item.startHour = dto.startHour;
    if (dto.hours !== undefined) item.hours = dto.hours;
    return item;
  }

  remove(id: number): void {
    const index = this.bookings.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Booking with id ${id} not found`);
    }
    this.bookings.splice(index, 1);
  }
}