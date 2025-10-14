import { Request, Response, NextFunction } from "express";
import { PrismaClient } from "@prisma/client";
import * as z from "zod";
const prisma = new PrismaClient();

export const getHomeScreenData = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    //TODO: Add in more comprehensive home screen data fetching logic
    //TODO: Add in caching for this endpoint
	//TODO: Add pre-made home screen data for non-logged in users
	//TODO: Add in premade exercises
	//TODO: Limit fields returned for each model to only what is necessary

    const userId = req.query.userId as string;
    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    // get previous 5 workouts for user
    const recentWorkouts = await prisma.user_workout.findMany({
      where: { userId: req.query.userId as string },
      orderBy: { date: "desc" },
      take: 5,
    });

    // Example: Fetch some data for the home screen
    const randomExercises = await prisma.exercises.findMany({
      take: 5,
      orderBy: { created_at: "desc" },
    });

    const oneRadonmExerciseWithDetails = await prisma.exercises.findFirst({
      where: { id: randomExercises[0]?.id },
    });

    const muscleGroups = await prisma.muscle_groups.findMany({orderBy: { name: "asc" }});

    res.json({
      recent_workouts: recentWorkouts,
      popular: randomExercises,
      session: oneRadonmExerciseWithDetails,
      focus: randomExercises,
      muscle_groups: muscleGroups,
    });
  } catch (error) {
    console.error("Error fetching home screen data:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
