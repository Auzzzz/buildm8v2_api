import z from 'zod';

const motto_zod = z.object({
    motto: z.string()
        .min(1, "Motto is required")
        .max(100, "Motto must be less than 100 characters")
        .optional(),
});

export {
    motto_zod
}