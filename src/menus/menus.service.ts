import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { INITIAL_MENUS, MenuItem } from './menus.data.js';
import type {
  CreateMenuDto,
  QueryMenusDto,
  UpdateMenuDto,
} from './schemas/menus.schemas.js';

@Injectable()
export class MenusService {
  private menus: MenuItem[] = INITIAL_MENUS.map((item) => ({ ...item }));
  private nextId = INITIAL_MENUS.length + 1;

  private enforceNonSpicyCategory(
    category: string,
    spicyLevel: number,
  ): number {
    if (
      (category === 'drink' || category === 'dessert') &&
      spicyLevel !== 0
    ) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors: [
          {
            field: 'spicyLevel',
            message:
              "หมวดหมู่ 'drink' หรือ 'dessert' ต้องมี spicyLevel เป็น 0 เท่านั้น",
          },
        ],
      });
    }
    return spicyLevel;
  }

  findAll(query: QueryMenusDto) {
    const { page, limit, category, maxPrice } = query;

    let filtered = [...this.menus];

    if (category !== undefined) {
      filtered = filtered.filter((item) => item.category === category);
    }

    if (maxPrice !== undefined) {
      filtered = filtered.filter((item) => item.price <= maxPrice);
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
      return [...this.menus];
    }
    return this.menus.filter(
      (item) =>
        item.name.toLowerCase().includes(keyword) ||
        item.shop.toLowerCase().includes(keyword),
    );
  }

  findOne(id: number): MenuItem {
    const found = this.menus.find((item) => item.id === id);
    if (!found) {
      throw new NotFoundException(`Menu item with id ${id} not found`);
    }
    return found;
  }

  create(dto: CreateMenuDto): MenuItem {
    const spicyLevel = this.enforceNonSpicyCategory(
      dto.category,
      dto.spicyLevel,
    );

    const created: MenuItem = {
      id: this.nextId++,
      name: dto.name,
      shop: dto.shop,
      category: dto.category,
      price: dto.price,
      spicyLevel,
    };
    this.menus.push(created);
    return created;
  }

  update(id: number, dto: UpdateMenuDto): MenuItem {
    const item = this.findOne(id);
    const nextCategory = dto.category ?? item.category;
    const nextSpicyLevel =
      dto.spicyLevel !== undefined ? dto.spicyLevel : item.spicyLevel;

    const enforcedSpicyLevel = this.enforceNonSpicyCategory(
      nextCategory,
      nextSpicyLevel,
    );

    if (dto.name !== undefined) item.name = dto.name;
    if (dto.shop !== undefined) item.shop = dto.shop;
    item.category = nextCategory;
    if (dto.price !== undefined) item.price = dto.price;
    item.spicyLevel = enforcedSpicyLevel;

    return item;
  }

  remove(id: number): void {
    const index = this.menus.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Menu item with id ${id} not found`);
    }
    this.menus.splice(index, 1);
  }
}