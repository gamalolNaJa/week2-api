import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Equipment, INITIAL_EQUIPMENTS } from './equipments.data.js';
import type {
  CreateEquipmentDto,
  QueryEquipmentsDto,
  UpdateEquipmentDto,
} from './schemas/equipments.schemas.js';

@Injectable()
export class EquipmentsService {
  private equipments: Equipment[] = [...INITIAL_EQUIPMENTS];

  findAll(query: QueryEquipmentsDto) {
    const { page, limit, category } = query;

    let filtered = this.equipments;
    if (category) {
      filtered = filtered.filter((item) => item.category === category);
    }

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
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
    return this.equipments.filter((item) =>
      item.name.toLowerCase().includes(keyword),
    );
  }

  findOne(id: number): Equipment {
    const equipment = this.equipments.find((item) => item.id === id);
    if (!equipment) {
      throw new NotFoundException(`ไม่พบข้อมูลอุปกรณ์รหัส ${id}`);
    }
    return equipment;
  }

  create(dto: CreateEquipmentDto): Equipment {
    const nextId =
      this.equipments.length > 0
        ? Math.max(...this.equipments.map((item) => item.id)) + 1
        : 1;

    const newEquipment: Equipment = {
      id: nextId,
      name: dto.name,
      category: dto.category,
      status: dto.status,
      pricePerDay: dto.status === 'repair' ? 0 : dto.pricePerDay,
      year: dto.year,
    };

    this.equipments.push(newEquipment);
    return newEquipment;
  }

  update(id: number, dto: UpdateEquipmentDto): Equipment {
    const index = this.equipments.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`ไม่พบข้อมูลอุปกรณ์รหัส ${id}`);
    }

    const current = this.equipments[index];
    const nextStatus = dto.status ?? current.status;
    const nextPricePerDay =
      dto.pricePerDay !== undefined ? dto.pricePerDay : current.pricePerDay;

    if (nextStatus === 'repair' && nextPricePerDay !== 0) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors: [
          {
            field: 'pricePerDay',
            message:
              'อุปกรณ์ที่อยู่ในสถานะ repair ต้องมี pricePerDay เป็น 0 เท่านั้น',
          },
        ],
      });
    }

    this.equipments[index] = {
      ...current,
      ...dto,
      status: nextStatus,
      pricePerDay: nextStatus === 'repair' ? 0 : nextPricePerDay,
    };

    return this.equipments[index];
  }

  remove(id: number): void {
    const index = this.equipments.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`ไม่พบข้อมูลอุปกรณ์รหัส ${id}`);
    }
    this.equipments.splice(index, 1);
  }
}