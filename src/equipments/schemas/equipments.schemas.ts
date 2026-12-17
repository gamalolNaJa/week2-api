import { z } from 'zod';

// TODO: ปรับรายการค่าใน enum ให้ตรงกับใบงานที่ 2
export const EquipmentCategoryEnum = z.enum(['camera', 'laptop', 'audio', 'other']);
export const EquipmentStatusEnum = z.enum(['available', 'borrowed', 'repair']);

export const EquipmentIdSchema = z.object({
    id: z.coerce
        .number()
        .int('id ต้องเป็นจำนวนเต็ม')
        .positive('id ต้องมากกว่า 0'),
});

export const QueryEquipmentsSchema = z.object({
    category: EquipmentCategoryEnum.optional(),
    page: z.coerce.number().int('page ต้องเป็นจำนวนเต็ม').min(1, 'page ต้องอย่างน้อย 1').default(1),
    limit: z.coerce
        .number()
        .int('limit ต้องเป็นจำนวนเต็ม')
        .min(1, 'limit ต้องอย่างน้อย 1')
        .max(50, 'limit ต้องไม่เกิน 50')
        .default(10),
});

export const SearchEquipmentsSchema = z.object({
    q: z.string().trim().min(1, 'กรุณาระบุคำค้นหา'),
});

const EquipmentBaseObjectSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, 'name ต้องไม่เป็นข้อความว่าง')
        .max(120, 'name ต้องยาวไม่เกิน 120 อักขระ'),
    category: EquipmentCategoryEnum,
    status: EquipmentStatusEnum,
    pricePerDay: z.coerce
        .number()
        .int('pricePerDay ต้องเป็นจำนวนเต็ม')
        .min(0, 'pricePerDay ต้องไม่ติดลบ')
        .max(5000, 'pricePerDay ต้องไม่เกิน 5000'),
    year: z.coerce
        .number()
        .int('year ต้องเป็นจำนวนเต็ม')
        .min(2550, 'year ต้องไม่น้อยกว่า 2550')
        .max(2569, 'year ต้องไม่เกิน 2569'),
});

const applyRepairPriceRule = <T extends z.ZodRawShape>(
    schema: z.ZodObject<T>,
) =>
    schema.refine(
        (data) => {
            const status = (data as { status?: unknown }).status;
            const pricePerDay = (data as { pricePerDay?: unknown }).pricePerDay;

            if (status === 'repair' && typeof pricePerDay === 'number') {
                return pricePerDay === 0;
            }
            return true;
        },
        {
            message: 'อุปกรณ์ที่อยู่ในสถานะ repair ต้องมี pricePerDay เป็น 0 เท่านั้น',
            path: ['pricePerDay'],
        },
    );
export const CreateEquipmentSchema = applyRepairPriceRule(EquipmentBaseObjectSchema);

export const UpdateEquipmentSchema = applyRepairPriceRule(
    EquipmentBaseObjectSchema.partial().refine(
        (data) => Object.keys(data).length > 0,
        { message: 'ต้องระบุข้อมูลอย่างน้อย 1 ฟิลด์เพื่อแก้ไข' },
    ),
);

export type EquipmentIdDto = z.infer<typeof EquipmentIdSchema>;
export type QueryEquipmentsDto = z.infer<typeof QueryEquipmentsSchema>;
export type SearchEquipmentsDto = z.infer<typeof SearchEquipmentsSchema>;
export type CreateEquipmentDto = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof UpdateEquipmentSchema>;