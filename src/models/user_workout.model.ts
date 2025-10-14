import z from "zod";

const create_user_workout_zod = z.object({
    userId: z.string().uuid("Invalid user ID format"),
    name: z.string()
        .min(1, "Name is required")
        .max(100, "Name must be less than 100 characters"),
    date: z.string()
        .datetime("Invalid date format")
        .optional()
        .or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format").optional()),
    description: z.string()
        .min(1, "Description is required")
        .max(500, "Description must be less than 500 characters")
        .optional(), 
    notes: z.string()
        .max(1000, "Notes must be less than 1000 characters")
        .optional(),
    location: z.string()
        .min(1, "Location is required")
        .max(100, "Location must be less than 100 characters")
        .optional(),
});

const update_user_workout_zod = z.object({
    name: z.string()
        .min(1, "Name is required")
        .max(100, "Name must be less than 100 characters")
        .optional(),
    date: z.string()
        .datetime("Invalid date format")
        .optional()
        .or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format").optional()),
    description: z.string()
        .max(500, "Description must be less than 500 characters")
        .optional(),
    notes: z.string()
        .max(1000, "Notes must be less than 1000 characters")
        .optional(),
    location: z.string()
        .max(100, "Location must be less than 100 characters")
        .optional(),
});

const create_workout_exercise_zod = z.object({
    exerciseId: z.string().uuid("Invalid exercise ID format"),
    sets: z.number()
        .int("Sets must be a whole number")
        .min(1, "Sets must be at least 1"),
    reps: z.number()
        .int("Reps must be a whole number")
        .min(1, "Reps must be at least 1"),
    weight: z.number()
        .min(0, "Weight cannot be negative"),
    time: z.number()
        .int("Time must be a whole number")
        .min(0, "Time cannot be negative")
        .optional(),
    restTime: z.number()
        .int("Rest time must be a whole number")
        .min(0, "Rest time cannot be negative")
        .optional(),
    repeats: z.number()
        .int("Repeats must be a whole number")
        .min(1, "Repeats must be at least 1")
        .optional(),
    notes: z.string()
        .max(500, "Exercise notes must be less than 500 characters")
        .optional(),
});

const create_complete_workout_zod = z.object({
    userId: z.string().uuid("Invalid user ID format"),
    name: z.string()
        .min(1, "Name is required")
        .max(100, "Name must be less than 100 characters"),
    date: z.string()
        .datetime("Invalid date format")
        .optional()
        .or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format").optional()),
    description: z.string()
        .max(500, "Description must be less than 500 characters")
        .optional(),
    notes: z.string()
        .max(1000, "Notes must be less than 1000 characters")
        .optional(),
    location: z.string()
        .max(100, "Location must be less than 100 characters")
        .optional(),
    exercises: z.array(create_workout_exercise_zod)
        .min(1, "At least one exercise is required")
        .optional(),
});

const get_user_workouts_zod = z.object({
    userId: z.string().uuid("Invalid user ID format"),
    page: z.string()
        .optional()
        .default("1")
        .transform((val) => parseInt(val, 10))
        .refine((val) => !isNaN(val) && val > 0, "Page must be a positive number"),
    limit: z.string()
        .optional()
        .default("10")
        .transform((val) => parseInt(val, 10))
        .refine((val) => !isNaN(val) && val > 0 && val <= 100, "Limit must be between 1 and 100"),
    startDate: z.string()
        .regex(/^\d{4}-\d{2}-\d{2}$/, "Start date must be in YYYY-MM-DD format")
        .optional(),
    endDate: z.string()
        .regex(/^\d{4}-\d{2}-\d{2}$/, "End date must be in YYYY-MM-DD format")
        .optional(),
});

export { 
    create_user_workout_zod, 
    update_user_workout_zod, 
    create_workout_exercise_zod,
    create_complete_workout_zod,
    get_user_workouts_zod
};