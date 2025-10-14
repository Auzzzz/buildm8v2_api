import express from "express";

const router = express.Router();

import * as screenDataController from "../controller/homeScreen.controller";

router.get("/home", screenDataController.getHomeScreenData);

export default router;