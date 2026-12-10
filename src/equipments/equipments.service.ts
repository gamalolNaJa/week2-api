import { Injectable, NotFoundException } from '@nestjs/common';
import {
  CreateEquipmentDto,
  QueryEquipmentDto,
  UpdateEquipmentDto,
} from './dto/equipment.dto.js';
import { Equipment, INITIAL_EQUIPMENTS } from './equipments.data.js';

@Injectable()
export class EquipmentsService {
  private equipments: Equipment[] = [...INITIAL_EQUIPMENTS];

  findAll(query: QueryEquipmentDto) {
    const { page, limit, type, status } = query;

    let filtered = this.equipments;
    if (type) {
      filtered = filtered.filter((item) => item.type === type);
    }
    if (status) {
      filtered = filtered.filter((item) => item.status === status);
    }

    const total = filtered.length;
    const totalPages = Math.ceil(total / limit);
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
    if (!q || q.trim() === '') {
      return this.equipments;
    }
    const keyword = q.toLowerCase();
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
      type: dto.type,
      status: dto.status,
      pricePerDay: dto.pricePerDay,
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

    this.equipments[index] = {
      ...this.equipments[index],
      ...dto,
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