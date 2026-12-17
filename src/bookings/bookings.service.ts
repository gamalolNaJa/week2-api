import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BookingItem, INITIAL_BOOKINGS } from './bookings.data.js';
import type {
  CreateBookingDto,
  QueryBookingsDto,
  UpdateBookingDto,
} from './schemas/booking.schema.js';

@Injectable()
export class BookingsService {
  private bookings: BookingItem[] = INITIAL_BOOKINGS.map((item) => ({ ...item }));
  private nextId = INITIAL_BOOKINGS.length + 1;

  private enforceEndHourRule(startHour: number, hours: number): void {
    if (startHour + hours > 20) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors: [
          {
            field: 'hours',
            message:
              'เวลาสิ้นสุดการจอง (startHour + hours) ต้องไม่เกิน 20 นาฬิกา',
          },
        ],
      });
    }
  }

  findAll(query: QueryBookingsDto) {
    const { page, limit, room, date } = query;

    let filtered = [...this.bookings];

    if (room !== undefined) {
      filtered = filtered.filter((item) => item.room === room);
    }

    if (date !== undefined) {
      filtered = filtered.filter((item) => item.date === date);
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

  search(q: string) {
    const keyword = q.trim().toLowerCase();
    if (!keyword) {
      return [...this.bookings];
    }
    return this.bookings.filter((item) =>
      item.bookedBy.toLowerCase().includes(keyword),
    );
  }

  findOne(id: number): BookingItem {
    const found = this.bookings.find((item) => item.id === id);
    if (!found) {
      throw new NotFoundException(`Booking with id ${id} not found`);
    }
    return found;
  }

  create(dto: CreateBookingDto): BookingItem {
    this.enforceEndHourRule(dto.startHour, dto.hours);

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
    const nextStartHour = dto.startHour ?? item.startHour;
    const nextHours = dto.hours ?? item.hours;

    this.enforceEndHourRule(nextStartHour, nextHours);

    if (dto.date !== undefined) item.date = dto.date;
    if (dto.room !== undefined) item.room = dto.room;
    if (dto.bookedBy !== undefined) item.bookedBy = dto.bookedBy;
    item.startHour = nextStartHour;
    item.hours = nextHours;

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