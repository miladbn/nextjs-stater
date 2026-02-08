/**
 * Swagger Schema Definitions
 * Centralized schema definitions for API responses
 */

export const swaggerSchemas = {
  ApiResponse: {
    type: "object",
    properties: {
      success: {
        type: "boolean",
        description: "Indicates if the request was successful",
        example: true,
      },
      data: {
        description: "Response data",
      },
      error: {
        type: "string",
        description: "Error message if request failed",
        example: "An error occurred",
      },
      message: {
        type: "string",
        description: "Success or informational message",
        example: "Operation completed successfully",
      },
    },
    required: ["success"],
  },
  ErrorResponse: {
    type: "object",
    properties: {
      success: {
        type: "boolean",
        example: false,
      },
      error: {
        type: "string",
        example: "An error occurred",
      },
      message: {
        type: "string",
        example: "Error message",
      },
    },
    required: ["success", "error"],
  },
  PaginationMeta: {
    type: "object",
    properties: {
      page: {
        type: "number",
        example: 1,
      },
      limit: {
        type: "number",
        example: 10,
      },
      total: {
        type: "number",
        example: 100,
      },
      totalPages: {
        type: "number",
        example: 10,
      },
    },
    required: ["page", "limit", "total", "totalPages"],
  },
  User: {
    type: "object",
    properties: {
      id: {
        type: "string",
        example: "507f1f77bcf86cd799439011",
      },
      email: {
        type: "string",
        format: "email",
        example: "user@example.com",
      },
      name: {
        type: "string",
        example: "John Doe",
      },
      createdAt: {
        type: "string",
        format: "date-time",
      },
      updatedAt: {
        type: "string",
        format: "date-time",
      },
    },
    required: ["id", "email"],
  },
};
