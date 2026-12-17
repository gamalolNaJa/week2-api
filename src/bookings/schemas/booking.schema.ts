import { z } from 'zod';

export const BookingRoomEnum = z.enum(['R301', 'R302', 'R401', 'R402']);

const isValidCalendarDate = (value: string): boolean => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) {
    return false;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }

  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
};

const CalendarDateSchema = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'date ต้องอยู่ในรูปแบบ YYYY-MM-DD')
  .refine(isValidCalendarDate, 'date ต้องเป็นวันที่ที่มีอยู่จริงตามปฏิทิน');

export const BookingIdSchema = z.object({
  id: z.coerce
    .number()
    .int('id ต้องเป็นจำนวนเต็ม')
    .positive('id ต้องมากกว่า 0'),
});

export const QueryBookingsSchema = z.object({
  room: BookingRoomEnum.optional(),
  date: CalendarDateSchema.optional(),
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

export const SearchBookingsSchema = z.object({
  q: z.string().trim().min(1, 'กรุณาระบุคำค้นหา'),
});

const BookingBaseObjectSchema = z.object({
  room: BookingRoomEnum,
  bookedBy: z
    .string()
    .trim()
    .min(1, 'bookedBy ต้องไม่เป็นข้อความว่าง')
    .max(80, 'bookedBy ต้องยาวไม่เกิน 80 อักขระ'),
  date: CalendarDateSchema,
  startHour: z.coerce
    .number()
    .int('startHour ต้องเป็นจำนวนเต็ม')
    .min(8, 'startHour ต้องไม่น้อยกว่า 8')
    .max(18, 'startHour ต้องไม่เกิน 18'),
  hours: z.coerce
    .number()
    .int('hours ต้องเป็นจำนวนเต็ม')
    .min(1, 'hours ต้องอย่างน้อย 1')
    .max(4, 'hours ต้องไม่เกิน 4'),
});

const applyEndHourRule = <T extends z.ZodRawShape>(schema: z.ZodObject<T>) =>
  schema.refine(
    (data) => {
      const startHour = (data as { startHour?: unknown }).startHour;
      const hours = (data as { hours?: unknown }).hours;

      if (typeof startHour === 'number' && typeof hours === 'number') {
        return startHour + hours <= 20;
      }
      return true;
    },
    {
      message: 'เวลาสิ้นสุดการจอง (startHour + hours) ต้องไม่เกิน 20 นาฬิกา',
      path: ['hours'],
    },
  );

export const CreateBookingSchema = applyEndHourRule(BookingBaseObjectSchema);

export const UpdateBookingSchema = applyEndHourRule(
  BookingBaseObjectSchema.partial().refine(
    (data) => Object.keys(data).length > 0,
    { message: 'ต้องระบุข้อมูลอย่างน้อย 1 ฟิลด์เพื่อแก้ไข' },
  ),
);

export type BookingIdDto = z.infer<typeof BookingIdSchema>;
export type QueryBookingsDto = z.infer<typeof QueryBookingsSchema>;
export type SearchBookingsDto = z.infer<typeof SearchBookingsSchema>;
export type CreateBookingDto = z.infer<typeof CreateBookingSchema>;
export type UpdateBookingDto = z.infer<typeof UpdateBookingSchema>;