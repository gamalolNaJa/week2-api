import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';
import { INITIAL_MENUS, MenuItem } from './menus.data.js';

export interface FindAllMenusQuery {
  shop?: string;
  maxPrice?: string;
  page?: string;
  limit?: string;
}

@Injectable()
export class MenusService {
  private menus: MenuItem[] = INITIAL_MENUS.map((item) => ({ ...item }));
  private nextId = INITIAL_MENUS.length + 1;

  private parsePositiveInt(raw: string | undefined, defaultValue: number, fieldName: string): number {
    if (raw === undefined || raw === '') {
      return defaultValue;
    }
    if (!/^\d+$/.test(raw)) {
      throw new BadRequestException(`${fieldName} must be a non-negative integer`);
    }
    const parsed = Number(raw);
    if (!Number.isInteger(parsed)) {
      throw new BadRequestException(`${fieldName} must be an integer`);
    }
    return parsed;
  }

  findAll(query: FindAllMenusQuery) {
    const page = this.parsePositiveInt(query.page, 1, 'page');
    if (page < 1) {
      throw new BadRequestException('page must be greater than or equal to 1');
    }

    const rawLimit = this.parsePositiveInt(query.limit, 10, 'limit');
    if (rawLimit < 1) {
      throw new BadRequestException('limit must be greater than or equal to 1');
    }
    const limit = Math.min(rawLimit, 50);

    let maxPrice: number | undefined;
    if (query.maxPrice !== undefined) {
      if (!/^\d+$/.test(query.maxPrice)) {
        throw new BadRequestException('maxPrice must be an integer greater than or equal to 0');
      }
      maxPrice = Number(query.maxPrice);
    }

    let filtered = [...this.menus];

    if (query.shop !== undefined && query.shop.trim() !== '') {
      const shopKeyword = query.shop.trim().toLowerCase();
      filtered = filtered.filter((item) => item.shop.toLowerCase().includes(shopKeyword));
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

  search(q?: string) {
    const keyword = (q ?? '').trim().toLowerCase();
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
    const created: MenuItem = {
      id: this.nextId++,
      name: dto.name,
      shop: dto.shop,
      category: dto.category,
      price: dto.price,
      spicyLevel: dto.spicyLevel,
    };
    this.menus.push(created);
    return created;
  }

  update(id: number, dto: UpdateMenuDto): MenuItem {
    const item = this.findOne(id);
    if (dto.name !== undefined) item.name = dto.name;
    if (dto.shop !== undefined) item.shop = dto.shop;
    if (dto.category !== undefined) item.category = dto.category;
    if (dto.price !== undefined) item.price = dto.price;
    if (dto.spicyLevel !== undefined) item.spicyLevel = dto.spicyLevel;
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