import { z } from 'zod';

// TODO: ปรับรายการค่าใน enum ให้ตรงกับใบงานที่ 2


export const MenuIdSchema = z.object({
  id: z.coerce
    .number()
    .int('id ต้องเป็นจำนวนเต็ม')
    .positive('id ต้องมากกว่า 0'),
});
export const MenuCategoryEnum = z.enum([
  'rice',
  'noodle',
  'drink',
  'dessert',
]);

export const QueryMenusSchema = z.object({
  category: MenuCategoryEnum.optional(),
  maxPrice: z.coerce
    .number()
    .int('maxPrice ต้องเป็นจำนวนเต็ม')
    .min(0, 'maxPrice ต้องไม่ติดลบ')
    .optional(),
  page: z.coerce
    .number()
    .int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องอย่างน้อย 1')
    .default(1),
  limit: z.coerce
    .number()
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องอย่างน้อย 1')
    .max(50, 'limit ต้องไม่เกิน 50')
    .default(10),
});

export const SearchMenusSchema = z.object({
  q: z.string().trim().min(1, 'กรุณาระบุคำค้นหา'),
});

const MenuBaseObjectSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'name ต้องไม่เป็นข้อความว่าง')
    .max(120, 'name ต้องยาวไม่เกิน 120 อักขระ'),
  shop: z
    .string()
    .trim()
    .min(1, 'shop ต้องไม่เป็นข้อความว่าง')
    .max(60, 'shop ต้องยาวไม่เกิน 60 อักขระ'),
  category: MenuCategoryEnum,
  price: z.coerce
    .number()
    .int('price ต้องเป็นจำนวนเต็ม')
    .min(10, 'price ต้องไม่น้อยกว่า 10')
    .max(500, 'price ต้องไม่เกิน 500'),
  spicyLevel: z.coerce
    .number()
    .int('spicyLevel ต้องเป็นจำนวนเต็ม')
    .min(0, 'spicyLevel ต้องไม่น้อยกว่า 0')
    .max(5, 'spicyLevel ต้องไม่เกิน 5'),
});

const applyNonSpicyCategoryRule = <T extends z.ZodRawShape>(
  schema: z.ZodObject<T>,
) =>
  schema.refine(
    (data) => {
      const category = (data as { category?: unknown }).category;
      const spicyLevel = (data as { spicyLevel?: unknown }).spicyLevel;

      if (
        (category === 'drink' || category === 'dessert') &&
        typeof spicyLevel === 'number'
      ) {
        return spicyLevel === 0;
      }
      return true;
    },
    {
      message:
        "หมวดหมู่ 'drink' หรือ 'dessert' ต้องมี spicyLevel เป็น 0 เท่านั้น",
      path: ['spicyLevel'],
    },
  );

export const CreateMenuSchema = applyNonSpicyCategoryRule(MenuBaseObjectSchema);

export const UpdateMenuSchema = applyNonSpicyCategoryRule(
  MenuBaseObjectSchema.partial().refine(
    (data) => Object.keys(data).length > 0,
    { message: 'ต้องระบุข้อมูลอย่างน้อย 1 ฟิลด์เพื่อแก้ไข' },
  ),
);


export type MenuIdDto = z.infer<typeof MenuIdSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;
export type SearchMenusDto = z.infer<typeof SearchMenusSchema>;
export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;