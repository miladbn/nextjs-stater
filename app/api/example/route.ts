import { NextRequest, NextResponse } from "next/server";
import { createApiResponse, handleApiError, validateMethod } from "@/lib/api";

/**
 * @swagger
 * /api/example:
 *   get:
 *     summary: Example GET endpoint
 *     description: Returns a greeting message with optional name parameter
 *     tags: [Example]
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *           default: "World"
 *         description: Name to greet
 *         required: false
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ExampleResponse'
 *             example:
 *               success: true
 *               data:
 *                 message: "Hello, World!"
 *                 timestamp: "2024-01-01T00:00:00.000Z"
 *               message: "Success"
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const name = searchParams.get("name") || "World";

    return NextResponse.json(
      createApiResponse(
        {
          message: `Hello, ${name}!`,
          timestamp: new Date().toISOString(),
        },
        undefined,
        "Success"
      )
    );
  } catch (error) {
    return NextResponse.json(
      createApiResponse(undefined, handleApiError(error)),
      { status: 500 }
    );
  }
}

/**
 * @swagger
 * /api/example:
 *   post:
 *     summary: Example POST endpoint
 *     description: Accepts JSON data and returns it with a timestamp
 *     tags: [Example]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "John Doe"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "john@example.com"
 *           example:
 *             name: "John Doe"
 *             email: "john@example.com"
 *     responses:
 *       201:
 *         description: Data received successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         received:
 *                           type: object
 *                         timestamp:
 *                           type: string
 *                           format: date-time
 *             example:
 *               success: true
 *               data:
 *                 received:
 *                   name: "John Doe"
 *                   email: "john@example.com"
 *                 timestamp: "2024-01-01T00:00:00.000Z"
 *               message: "Data received successfully"
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
export async function POST(request: NextRequest) {
  try {
    validateMethod(request, ["POST"]);
    
    const body = await request.json();

    return NextResponse.json(
      createApiResponse(
        {
          received: body,
          timestamp: new Date().toISOString(),
        },
        undefined,
        "Data received successfully"
      ),
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      createApiResponse(undefined, handleApiError(error)),
      { status: 500 }
    );
  }
}
