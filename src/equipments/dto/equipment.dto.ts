import { BadRequestException } from '@nestjs/common';
import { EquipmentStatus, EquipmentType } from '../equipments.data.js';

export const VALID_TYPES: EquipmentType[] = [
  'camera',
  'laptop',
  'sensor',
  'projector',
];

export const VALID_STATUSES: EquipmentStatus[] = [
  'available',
  'borrowed',
  'repair',
];

export function parseIntValue(value: unknown, fieldName: string): number {
  if (typeof value === 'number') {
    if (Number.isInteger(value)) return value;
    throw new BadRequestException(`${fieldName} ต้องเป็นจำนวนเต็ม`);
  }
  if (typeof value === 'string' && value.trim() !== '') {
    const num = Number(value);
    if (Number.isInteger(num)) return num;
  }
  throw new BadRequestException(`${fieldName} ต้องเป็นจำนวนเต็ม`);
}

export class QueryEquipmentDto {
  page: number;
  limit: number;
  type?: EquipmentType;
  status?: EquipmentStatus;

  constructor(raw: Record<string, unknown> = {}) {
    this.page =
      raw.page !== undefined ? parseIntValue(raw.page, 'page') : 1;
    this.limit =
      raw.limit !== undefined ? parseIntValue(raw.limit, 'limit') : 10;

    if (this.page < 1) {
      throw new BadRequestException('page ต้องมากกว่าหรือเท่ากับ 1');
    }
    if (this.limit < 1 || this.limit > 50) {
      throw new BadRequestException('limit ต้องอยู่ระหว่าง 1 ถึง 50');
    }

    if (raw.type !== undefined) {
      if (
        typeof raw.type !== 'string' ||
        !VALID_TYPES.includes(raw.type as EquipmentType)
      ) {
        throw new BadRequestException(
          `type ต้องเป็น ${VALID_TYPES.join(', ')} เท่านั้น`,
        );
      }
      this.type = raw.type as EquipmentType;
    }

    if (raw.status !== undefined) {
      if (
        typeof raw.status !== 'string' ||
        !VALID_STATUSES.includes(raw.status as EquipmentStatus)
      ) {
        throw new BadRequestException(
          `status ต้องเป็น ${VALID_STATUSES.join(', ')} เท่านั้น`,
        );
      }
      this.status = raw.status as EquipmentStatus;
    }
  }
}

export class CreateEquipmentDto {
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;

  constructor(raw: unknown) {
    if (!raw || typeof raw !== 'object') {
      throw new BadRequestException('ข้อมูลไม่ถูกต้อง');
    }
    const body = raw as Record<string, unknown>;

    if (typeof body.name !== 'string') {
      throw new BadRequestException('name ต้องเป็นข้อความ');
    }
    const trimmedName = body.name.trim();
    if (trimmedName.length < 1 || trimmedName.length > 120) {
      throw new BadRequestException('name ต้องมีความยาว 1 ถึง 120 อักขระ');
    }

    if (
      typeof body.type !== 'string' ||
      !VALID_TYPES.includes(body.type as EquipmentType)
    ) {
      throw new BadRequestException(
        `type ต้องเป็น ${VALID_TYPES.join(', ')} เท่านั้น`,
      );
    }

    if (
      typeof body.status !== 'string' ||
      !VALID_STATUSES.includes(body.status as EquipmentStatus)
    ) {
      throw new BadRequestException(
        `status ต้องเป็น ${VALID_STATUSES.join(', ')} เท่านั้น`,
      );
    }

    const pricePerDay = parseIntValue(body.pricePerDay, 'pricePerDay');
    if (pricePerDay < 0 || pricePerDay > 5000) {
      throw new BadRequestException('pricePerDay ต้องอยู่ระหว่าง 0 ถึง 5000');
    }

    const year = parseIntValue(body.year, 'year');
    if (year < 2550 || year > 2569) {
      throw new BadRequestException('year ต้องอยู่ระหว่าง 2550 ถึง 2569');
    }

    this.name = trimmedName;
    this.type = body.type as EquipmentType;
    this.status = body.status as EquipmentStatus;
    this.pricePerDay = pricePerDay;
    this.year = year;
  }
}

export class UpdateEquipmentDto {
  name?: string;
  type?: EquipmentType;
  status?: EquipmentStatus;
  pricePerDay?: number;
  year?: number;

  constructor(raw: unknown) {
    if (!raw || typeof raw !== 'object') {
      throw new BadRequestException('ข้อมูลไม่ถูกต้อง');
    }
    const body = raw as Record<string, unknown>;

    if (body.name !== undefined) {
      if (typeof body.name !== 'string') {
        throw new BadRequestException('name ต้องเป็นข้อความ');
      }
      const trimmedName = body.name.trim();
      if (trimmedName.length < 1 || trimmedName.length > 120) {
        throw new BadRequestException('name ต้องมีความยาว 1 ถึง 120 อักขระ');
      }
      this.name = trimmedName;
    }

    if (body.type !== undefined) {
      if (
        typeof body.type !== 'string' ||
        !VALID_TYPES.includes(body.type as EquipmentType)
      ) {
        throw new BadRequestException(
          `type ต้องเป็น ${VALID_TYPES.join(', ')} เท่านั้น`,
        );
      }
      this.type = body.type as EquipmentType;
    }

    if (body.status !== undefined) {
      if (
        typeof body.status !== 'string' ||
        !VALID_STATUSES.includes(body.status as EquipmentStatus)
      ) {
        throw new BadRequestException(
          `status ต้องเป็น ${VALID_STATUSES.join(', ')} เท่านั้น`,
        );
      }
      this.status = body.status as EquipmentStatus;
    }

    if (body.pricePerDay !== undefined) {
      const pricePerDay = parseIntValue(body.pricePerDay, 'pricePerDay');
      if (pricePerDay < 0 || pricePerDay > 5000) {
        throw new BadRequestException('pricePerDay ต้องอยู่ระหว่าง 0 ถึง 5000');
      }
      this.pricePerDay = pricePerDay;
    }

    if (body.year !== undefined) {
      const year = parseIntValue(body.year, 'year');
      if (year < 2550 || year > 2569) {
        throw new BadRequestException('year ต้องอยู่ระหว่าง 2550 ถึง 2569');
      }
      this.year = year;
    }
  }
}