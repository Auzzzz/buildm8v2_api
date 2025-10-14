import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'BuildM8 API',
      version: '1.0.0',
      description: 'Express JS API for BuildM8 - A comprehensive Build and workout management system',
      contact: {
        name: 'BuildM8 Team',
        email: 'support@Buildm8.com',
      },
    },
    servers: [
      {
        url: 'http://localhost:3001',
        description: 'Development server',
      },
      {
        url: 'https://api.Buildm8.com',
        description: 'Production server',
      },
    ],
    tags: [
      {
        name: 'General',
        description: 'General API endpoints',
      },
      {
        name: 'Test',
        description: 'Test endpoints for development and debugging',
      },
      {
        name: 'Exercises',
        description: 'Exercise management endpoints',
      },
      {
        name: 'Users',
        description: 'User management endpoints',
      },
      {
        name: 'Workouts',
        description: 'Workout management endpoints',
      },
      {
        name: 'Authentication',
        description: 'Authentication and authorization endpoints',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              description: 'User unique identifier',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'User email address',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'User creation timestamp',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'User last update timestamp',
            },
          },
        },
        Exercise: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              description: 'Exercise unique identifier',
            },
            exercise_name: {
              type: 'string',
              description: 'Name of the exercise',
            },
            short_youtube_demonstration: {
              type: 'string',
              description: 'Short YouTube video demonstration URL',
            },
            in_depth_youtube_explanation: {
              type: 'string',
              description: 'In-depth YouTube explanation URL',
            },
            difficulty_level_id: {
              type: 'string',
              format: 'uuid',
              description: 'Difficulty level reference',
            },
            target_muscle_group_id: {
              type: 'string',
              format: 'uuid',
              description: 'Target muscle group reference',
            },
            created_at: {
              type: 'string',
              format: 'date-time',
              description: 'Exercise creation timestamp',
            },
            updated_at: {
              type: 'string',
              format: 'date-time',
              description: 'Exercise last update timestamp',
            },
          },
        },
        UserWorkout: {
          type: 'object',
          properties: {
            userWorkoutId: {
              type: 'string',
              format: 'uuid',
              description: 'Workout unique identifier',
            },
            userId: {
              type: 'string',
              format: 'uuid',
              description: 'User unique identifier',
            },
            date: {
              type: 'string',
              format: 'date-time',
              description: 'Workout date',
            },
            notes: {
              type: 'string',
              description: 'Workout notes',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Workout creation timestamp',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Workout last update timestamp',
            },
          },
        },
        UserWorkoutExercise: {
          type: 'object',
          properties: {
            userWorkoutExercisesId: {
              type: 'string',
              format: 'uuid',
              description: 'Workout exercise unique identifier',
            },
            userWorkoutId: {
              type: 'string',
              format: 'uuid',
              description: 'Workout reference',
            },
            exerciseId: {
              type: 'string',
              format: 'uuid',
              description: 'Exercise reference',
            },
            sets: {
              type: 'integer',
              description: 'Number of sets',
            },
            reps: {
              type: 'integer',
              description: 'Number of repetitions',
            },
            weight: {
              type: 'number',
              format: 'float',
              description: 'Weight used',
            },
            time: {
              type: 'integer',
              description: 'Time duration in seconds',
            },
            restTime: {
              type: 'integer',
              description: 'Rest time in seconds',
            },
            repeats: {
              type: 'integer',
              description: 'Number of repeats',
            },
            notes: {
              type: 'string',
              description: 'Exercise-specific notes',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Creation timestamp',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Last update timestamp',
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              description: 'Error message',
            },
            error: {
              type: 'string',
              description: 'Error details',
            },
          },
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ['./src/routes/*.ts', './src/controller/*.ts'], // paths to files containing OpenAPI definitions
};

const specs = swaggerJSDoc(options);

export { specs, swaggerUi };
