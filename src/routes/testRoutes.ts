import express from "express";
import testController from "../controller/testController"


const router = express.Router();
const { fusionAuthCheck } = require("../services/authCheck");


router.get("/", fusionAuthCheck, testController.helloWorld);
router.get("/test", testController.fusionTest);
router.get("/validate", testController.fusionValidateToken);
// router.get("/exercises", testController.exerciseTest);
router.post("/webhook", testController.webhook);

// router.get("/getme", JWTService.test, testController.getme);


export default router;