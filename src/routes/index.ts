import express from 'express'
import testRoutes from './testRoutes'
import user_propertyRoutes from './user_property.routes'


const router = express.Router()

router.use('/test', testRoutes)

//User
router.use('/user/properties', user_propertyRoutes)


export default router;


