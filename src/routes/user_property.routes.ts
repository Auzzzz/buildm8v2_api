import express from "express";
import user_propertyController from "../controller/user_property.controller";


const router = express.Router();
const { fusionAuthCheck } = require("../services/authCheck");

router.get("/", user_propertyController.getUserProperties)

export default router;