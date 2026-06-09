import swaggerJsdoc from "swagger-jsdoc";
import env from "./env.config.js";

// Swagger definition
const swaggerOptions = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "Operyn API",
      version: "1.0.0",
      description:
        "Operyn is a modern Enterprise Internal Ticketing System (EITS) that centralizes internal service requests, issue management, approvals, and operational workflows across departments.",
      contact: {
        name: "Philip Oyelegbin",
        email: "info@philip.oyelegbin.com.ng",
        url: "https://philip.oyelegbin.com.ng",
      },
    },
    servers: [
      {
        url: `http://localhost:${env.PORT}/api/v1`,
        description: "Development server",
      },
      {
        url: `https://operyn.vercel.app/api/v1`,
        description: "Staging server",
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
