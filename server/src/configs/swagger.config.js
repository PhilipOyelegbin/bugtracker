import swaggerJsdoc from "swagger-jsdoc";
import { env } from "./env.config.js";

// Swagger definition
const swaggerOptions = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "Operyn API",
      version: "1.0.0",
      description: "API documentation for operyn application",
      contact: {
        name: "Philip Oyelegbin",
        email: "info@philipoeyelgbin.com.ng",
        url: "https://philipoeyelgbin.com.ng",
      },
    },
    servers: [
      {
        url: `http://localhost:${env.PORT}/api/v1`,
        description: "Development server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },
  apis: ["./src/routes/*.js", "./src/entities/*.js", "./index.js"],
};

export const swaggerSpec = swaggerJsdoc(swaggerOptions);

export const swaggerUiOptions = {
  explorer: true,
  swaggerOptions: {
    defaultModelsExpandDepth: 1,
    docExpansion: "none",
    persistAuthorization: true,
    filter: true,
    tagsSorter: "alpha",
    operationsSorter: "alpha",
  },
};
