import express from 'express'
import testRoutes from './testRoutes'

import authRoutes from './auth.routes'
import user_workout_routes from './user_workout.routes'
import screen_data_routes from './screen_data.routes'

const router = express.Router()

router.use('/test', testRoutes)

router.use('/auth', authRoutes);
router.use('/user_workouts', user_workout_routes);
router.use('/screen_data', screen_data_routes);
export default router;


