import express from "express";
import testController from "../controller/testController"

const router = express.Router();
const { fusionAuthCheck } = require("../services/authCheck");

/**
 * @swagger
 * /test:
 *   get:
 *     summary: Hello World endpoint (protected)
 *     description: A simple test endpoint that requires authentication
 *     tags: [Test]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Success
 *         content:
 *           text/plain:
 *             schema:
 *               type: string
 *               example: "Hello World"
 *       401:
 *         description: Unauthorized
 */
router.get("/", fusionAuthCheck, testController.helloWorld);

/**
 * @swagger
 * /test/test:
 *   get:
 *     summary: Fusion Auth user test
 *     description: Test endpoint to retrieve user by email from FusionAuth
 *     tags: [Test]
 *     responses:
 *       200:
 *         description: User data retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 user:
 *                   type: object
 *                   description: User information from FusionAuth
 */
router.get("/test", testController.fusionTest);

/**
 * @swagger
 * /test/validate:
 *   get:
 *     summary: Validate JWT token
 *     description: Validate a JWT token using FusionAuth
 *     tags: [Test]
 *     parameters:
 *       - in: header
 *         name: token
 *         required: true
 *         schema:
 *           type: string
 *         description: JWT token to validate
 *     responses:
 *       200:
 *         description: Token validation result
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 jwt:
 *                   type: object
 *                   description: JWT validation response
 */
router.get("/validate", testController.fusionValidateToken);

/**
 * @swagger
 * /test/exercises:
 *   get:
 *     summary: Get all exercises
 *     description: Retrieve all exercises from the database
 *     tags: [Test, Exercises]
 *     responses:
 *       200:
 *         description: List of exercises retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Exercise'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get("/exercises", testController.exerciseTest);

router.post("/webhook", testController.webhook);


export default router;