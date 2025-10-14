import express from "express";

const router = express.Router();

import * as userWorkoutController from "../controller/userWorkout.controller";

router.get("/", userWorkoutController.getUserWorkouts);
router.post("/", userWorkoutController.createUserWorkout);
router.post("/complete", userWorkoutController.createCompleteWorkout);
router.put("/:id", userWorkoutController.updateUserWorkout);
router.delete("/d/:id", userWorkoutController.deleteUserWorkout);

export default router;