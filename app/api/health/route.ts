import { NextResponse } from "next/server";
import { createApiResponse } from "@/lib/api";

/**
 * @swagger
 * /api/health:
 *   get:
 *     summary: Health check endpoint
 *     description: Returns the health status of the API service
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Service is healthy
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/HealthResponse'
 *             example:
 *               success: true
 *               data:
 *                 status: "ok"
 *                 timestamp: "2024-01-01T00:00:00.000Z"
 *               message: "Service is healthy"
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
export async function GET() {
  try {
    return NextResponse.json(
      createApiResponse(
        {
          status: "ok",
          timestamp: new Date().toISOString(),
        },
        undefined,
        "Service is healthy"
      )
    );
  } catch {
    return NextResponse.json(
      createApiResponse(undefined, "Health check failed"),
      { status: 500 }
    );
  }
}
