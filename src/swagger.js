import swaggerJsdoc from "swagger-jsdoc";
import dotenv from "dotenv";

dotenv.config();

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "User API Documentation",
      version: "1.0.0",
      description: "API for managing users with full CRUD operations",
      contact: {
        name: "API Support",
        url: process.env.URL_API,
      },
    },
    servers: [
      {
        url: process.env.URL_API ,
        description: "Development server",
      },
    ],
    components: {
      schemas: {
        User: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              description: "Unique user identifier",
            },
            name: {
              type: "string",
              description: "User's full name",
            },
            email: {
              type: "string",
              format: "email",
              description: "User's email address",
            },
            phone: {
              type: "string",
              description: "User's phone number",
            },
            address: {
              type: "string",
              description: "User's address",
            },
            createdAt: {
              type: "string",
              format: "date-time",
              description: "Creation timestamp",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
              description: "Last update timestamp",
            },
          },
          required: ["name", "email"],
        },
        CreateUserInput: {
          type: "object",
          properties: {
            name: {
              type: "string",
              description: "User's full name",
            },
            email: {
              type: "string",
              format: "email",
              description: "User's email address",
            },
            phone: {
              type: "string",
              description: "User's phone number",
            },
            address: {
              type: "string",
              description: "User's address",
            },
          },
          required: ["name", "email"],
        },
        Error: {
          type: "object",
          properties: {
            message: {
              type: "string",
              description: "Error message",
            },
          },
        },
      },
    },
  },
  apis: ["./src/routes/userRoutes.js"],
};

const swaggerSpec = swaggerJsdoc(options);
export default swaggerSpec;
