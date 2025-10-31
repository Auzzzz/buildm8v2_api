import express from "express";
import user_propertyController from "../controller/user_property.controller";


const router = express.Router();
const { fusionAuthCheck } = require("../services/authCheck");

router.get("/", user_propertyController.getUserProperties);
router.post("/", user_propertyController.addUserProperty);

export default router;