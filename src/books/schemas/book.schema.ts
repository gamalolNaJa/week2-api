import { z } from 'zod';

export const BookIdSchema = z.object({
  id: z.coerce
    .number()
    .int('id ต้องเป็นจำนวนเต็ม')
    .positive('id ต้องมากกว่า 0'),
});

export const QueryBooksSchema = z.object({
  category: z.string().trim().min(1).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export const SearchBooksSchema = z.object({
  q: z.string().trim().min(1, 'กรุณาระบุคำค้นหา'),
});

export const CreateBookSchema = z.object({
  title: z.string().trim().min(1, 'title ต้องไม่เป็นข้อความว่าง'),
  author: z.string().trim().min(1, 'author ต้องไม่เป็นข้อความว่าง'),
  category: z.string().trim().min(1, 'category ต้องไม่เป็นข้อความว่าง'),
  price: z.coerce.number().min(0, 'price ต้องไม่ติดลบ'),
  year: z.coerce.number().int('year ต้องเป็นจำนวนเต็ม'),
  isbn: z
    .string()
    .trim()
    .min(1, 'isbn ต้องไม่เป็นข้อความว่าง')
    .max(17, 'isbn ต้องยาวไม่เกิน 17 อักขระ')
    .optional(),
  stock: z.coerce
    .number()
    .int('stock ต้องเป็นจำนวนเต็ม')
    .min(0, 'stock ต้องไม่ติดลบ')
    .max(2_147_483_647, 'stock เกินค่าสูงสุดของชนิด INT')
    .optional(),
});

export const UpdateBookSchema = CreateBookSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  { message: 'ต้องระบุข้อมูลอย่างน้อย 1 ฟิลด์เพื่อแก้ไข' },
);

export type BookIdDto = z.infer<typeof BookIdSchema>;
export type QueryBooksDto = z.infer<typeof QueryBooksSchema>;
export type SearchBooksDto = z.infer<typeof SearchBooksSchema>;
export type CreateBookDto = z.infer<typeof CreateBookSchema>;
export type UpdateBookDto = z.infer<typeof UpdateBookSchema>;