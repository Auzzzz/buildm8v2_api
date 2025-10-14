import express from "express";

const router = express.Router();

import * as authController from "../controller/auth.controller";

router.get("/getUser", authController.fusionRetrieveUser);
router.patch("/motto", authController.updateUserMotto);
router.patch("/userData", authController.updateFusionUserData);

export default router;