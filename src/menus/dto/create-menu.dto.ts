// src/menus/dto/create-menu.dto.ts
import { IsIn, IsInt, IsString, Length, Max, Min } from 'class-validator';
import type { MenuCategory } from '../menus.data.js';

export const MENU_CATEGORIES: MenuCategory[] = ['rice', 'noodle', 'drink', 'dessert'];

export class CreateMenuDto {
  @IsString()
  @Length(1, 120)
  name!: string;

  @IsString()
  @Length(1, 60)
  shop!: string;

  @IsIn(MENU_CATEGORIES)
  category!: MenuCategory;

  @IsInt()
  @Min(10)
  @Max(500)
  price!: number;

  @IsInt()
  @Min(0)
  @Max(5)
  spicyLevel!: number;
}