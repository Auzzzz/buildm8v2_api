// import { Request, Response, NextFunction } from "express";
// import { PrismaClient, user_workout_exercises } from "@prisma/client";
// import * as z from "zod";
// const prisma = new PrismaClient();

// import {
//   create_user_workout_zod,
//   update_user_workout_zod,
//   create_complete_workout_zod,
//   get_user_workouts_zod,
// } from "../models/user_workout.model";


// async function createUserWorkout(
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) {
//   try {
//     // First, validate the input using Zod
//     const validatedData = create_user_workout_zod.parse(req.body);

//     // Extract validated data
//     const { userId, name, date, description, notes, location } = validatedData;

//     // Create the user workout in the database
//     const userWorkout = await prisma.user_workout.create({
//       data: {
//         userId,
//         name,
//         date: date ? new Date(date) : new Date(), // Convert string to Date if provided, otherwise use current date
//         description,
//         notes,
//         location,
//       },
//     });

//     return res.status(201).json({
//       msg: "User workout created successfully",
//       data: userWorkout,
//     });
//   } catch (error: any) {
//     if (error instanceof z.ZodError) {
//       return res.status(400).json({
//         msg: "Validation error",
//         errors: error.errors.map((err) => ({
//           field: err.path.join("."),
//           message: err.message,
//         })),
//       });
//     }

//     // Prisma errors
//     if (error.code === "P2002") {
//       return res.status(409).json({
//         msg: "Conflict: A workout with this combination already exists",
//         error: error.message,
//       });
//     }

//     if (error.code === "P2003") {
//       return res.status(400).json({
//         msg: "Foreign key constraint failed - User not found",
//         error: error.message,
//       });
//     }

//     // Handle other errors
//     console.error("Error creating user workout:", error);
//     return res.status(500).json({
//       msg: "Internal server error",
//       error: error.message,
//     });
//   }
// }

// async function updateUserWorkout(
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) {

//   try {
//     const { id } = req.params;
     

//     // Validate the workout ID
//     const workoutIdSchema = z.string().uuid("Invalid workout ID format");
//     const validatedWorkoutId = workoutIdSchema.parse(id);

//     // Validate the update data
//     const validatedData = update_user_workout_zod.parse(req.body);

//     // Check if workout exists
//     const existingWorkout = await prisma.user_workout.findUnique({
//       where: { userWorkoutId: validatedWorkoutId },
//     });

//     if (!existingWorkout) {
//       return res.status(404).json({
//         msg: "Workout not found",
//       });
//     }

//     // Update the workout, Return the updated workout including user and exercises
//     const updatedWorkout = await prisma.user_workout.update({
//       where: { userWorkoutId: validatedWorkoutId },
//       data: {
//         ...validatedData,
//         date: validatedData.date ? new Date(validatedData.date) : undefined,
//       },
//       include: {
//         user: true,
//         exercises: true,
//       },
//     });

//     return res.status(200).json({
//       msg: "User workout updated successfully",
//       data: updatedWorkout,
//     });
//   } catch (error: any) {
//     if (error instanceof z.ZodError) {
//         console.log(error)
//       return res.status(400).json({
//         msg: "Validation error",
//         errors: error.errors.map((err) => ({
//           field: err.path.join("."),
//           message: err.message,
//         })),
//       });
      
//     }

//     console.error("Error updating user workout:", error);
//     return res.status(500).json({
//       msg: "Internal server error",
//       error: error.message,
//     });
//   }
// }

// async function getUserWorkouts(
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) {

//   try {
//     //TODO: add check of userId
//     // Validate query parameters
//     const { userId, page, limit, startDate, endDate } = get_user_workouts_zod.parse(
//       req.query
//     );



//     // Build date filter
//     const dateFilter: any = {};
//     if (startDate) dateFilter.gte = new Date(startDate);
//     if (endDate) dateFilter.lte = new Date(endDate);

//     // Calculate pagination
//     const skip = (page - 1) * limit;

//     // Get workouts with pagination
//     const [workouts, total] = await Promise.all([
//       prisma.user_workout.findMany({
//         where: {
//           userId,
//           ...(Object.keys(dateFilter).length > 0 && { date: dateFilter }),
//         },
//         include: {
//           exercises: true, // Get exercises without nested exercise details for now
//         },
//         orderBy: { date: "desc" },
//         skip,
//         take: limit,
//       }),
//       prisma.user_workout.count({
//         where: {
//           userId,
//           ...(Object.keys(dateFilter).length > 0 && { date: dateFilter }),
//         },
//       }),
//     ]);

//     return res.status(200).json({
//       msg: "User workouts retrieved successfully",
//       data: {
//         workouts,
//         pagination: {
//           page,
//           limit,
//           total,
//           pages: Math.ceil(total / limit),
//         },
//       },
//     });
//   } catch (error: any) {
//     if (error instanceof z.ZodError) {
//       return res.status(400).json({
//         msg: "Validation error",
//         errors: error.errors.map((err) => ({
//           field: err.path.join("."),
//           message: err.message,
//         })),
//       });
//     }

//     console.error("Error getting user workouts:", error);
//     return res.status(500).json({
//       msg: "Internal server error",
//       error: error.message,
//     });
//   }
// }

// async function createCompleteWorkout(
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) {
//   try {
//     // Validate the complete workout data
//     const validatedData = create_complete_workout_zod.parse(req.body);

//     const { userId, name, date, description, notes, location, exercises } =
//       validatedData;

//     // Validate that all exercises exist before creating the workout
//     if (exercises && exercises.length > 0) {
//       const exerciseIds = exercises.map(ex => ex.exerciseId);
//       const existingExercises = await prisma.exercises.findMany({
//         where: {
//           id: {
//             in: exerciseIds
//           }
//         },
//         select: { id: true }
//       });

//       const existingIds = existingExercises.map(ex => ex.id);
//       const missingIds = exerciseIds.filter(id => !existingIds.includes(id));

//       if (missingIds.length > 0) {
//         return res.status(400).json({
//           msg: "Some exercises not found",
//           error: `Exercise IDs not found: ${missingIds.join(', ')}`,
//           missingExerciseIds: missingIds
//         });
//       }
//     }

//     // Use a transaction to create workout and exercises together
//     const result = await prisma.$transaction(async (tx) => {
//       // Create the workout
//       const workout = await tx.user_workout.create({
//         data: {
//           userId,
//           name,
//           date: date ? new Date(date) : new Date(),
//           description,
//           notes,
//           location,
//         },
//       });

//       // Create exercises if provided
//       let workoutExercises: user_workout_exercises[] = [];
//       if (exercises && exercises.length > 0) {
//         workoutExercises = await Promise.all(
//           exercises.map((exercise) =>
//             tx.user_workout_exercises.create({
//               data: {
//                 userWorkoutId: workout.userWorkoutId,
//                 ...exercise,
//               },
//             })
//           )
//         );
//       }

//       return { workout, exercises: workoutExercises };
//     });

//     return res.status(201).json({
//       msg: "Complete workout created successfully",
//       data: result,
//     });
//   } catch (error: any) {
//     if (error instanceof z.ZodError) {
//       return res.status(400).json({
//         msg: "Validation error",
//         errors: error.errors.map((err) => ({
//           field: err.path.join("."),
//           message: err.message,
//         })),
//       });
//     }

//     // Handle Prisma errors
//     if (error.code === "P2002") {
//       return res.status(409).json({
//         msg: "Conflict: A workout with this combination already exists",
//         error: error.message,
//       });
//     }

//     if (error.code === "P2003") {
//       return res.status(400).json({
//         msg: "Foreign key constraint failed - User or Exercise not found",
//         error: error.message,
//       });
//     }

//     console.error("Error creating complete workout:", error);
//     return res.status(500).json({
//       msg: "Internal server error",
//       error: error.message,
//     });
//   }
// }

// async function deleteUserWorkout(
//   req: Request,
//   res: Response,
//     next: NextFunction
// ) {
//     try {
//         const { id } = req.params;

//         // Validate the workout ID
//         const workoutIdSchema = z.string().uuid("Invalid workout ID format");
//         const validatedWorkoutId = workoutIdSchema.parse(id);
//         // Check if workout exists
//         const existingWorkout = await prisma.user_workout.findUnique({
//             where: { userWorkoutId: validatedWorkoutId },
//         });
//         if (!existingWorkout) {
//             return res.status(404).json({
//                 msg: "Workout not found",
//             });
//         }
//         // Delete the workout
//         await prisma.user_workout.delete({
//             where: { userWorkoutId: validatedWorkoutId },
//         });
//         return res.status(200).json({
//             msg: "User workout deleted successfully",
//         });
//     } catch (error: any) {
//         if (error instanceof z.ZodError) {
//             return res.status(400).json({
//                 msg: "Validation error",
//                 errors: error.errors.map((err) => ({
//                     field: err.path.join("."),
//                     message: err.message,
//                 })),
//             });
//         }
//         console.error("Error deleting user workout:", error);
//         return res.status(500).json({
//             msg: "Internal server error",
//             error: error.message,
//         });
//     }
// }

// export {
//   createUserWorkout,
//   updateUserWorkout,
//   getUserWorkouts,
//   createCompleteWorkout,
//     deleteUserWorkout
// };
