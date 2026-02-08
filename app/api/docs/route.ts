import { swaggerSpec } from "@/lib/swagger";
import { NextResponse } from "next/server";

/**
 * @swagger
 * /api/docs:
 *   get:
 *     summary: Get Swagger API documentation JSON
 *     tags: [Docs]
 *     responses:
 *       200:
 *         description: Swagger specification JSON
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 */
export async function GET() {
  return NextResponse.json(swaggerSpec);
}
