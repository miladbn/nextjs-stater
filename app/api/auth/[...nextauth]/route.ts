/**
 * NextAuth.js API Route Handler
 * 
 * This file sets up NextAuth.js API routes
 * Make sure to configure lib/auth.ts first
 */

// import NextAuth from "next-auth";
// import { authOptions } from "@/lib/auth";

/**
 * @swagger
 * /api/auth/{provider}:
 *   get:
 *     summary: NextAuth.js authentication endpoint
 *     description: Handles authentication requests (sign in, sign out, callbacks)
 *     tags: [Auth]
 *     parameters:
 *       - in: path
 *         name: provider
 *         required: true
 *         schema:
 *           type: string
 *         description: Authentication provider or action (signin, signout, callback, etc.)
 *     responses:
 *       200:
 *         description: Authentication response
 *       302:
 *         description: Redirect response
 *       501:
 *         description: NextAuth.js not configured
 */
// Uncomment and configure after setting up lib/auth.ts
// const handler = NextAuth(authOptions);
// export { handler as GET, handler as POST };

/**
 * @swagger
 * /api/auth/{provider}:
 *   post:
 *     summary: NextAuth.js authentication endpoint (POST)
 *     description: Handles POST authentication requests
 *     tags: [Auth]
 *     parameters:
 *       - in: path
 *         name: provider
 *         required: true
 *         schema:
 *           type: string
 *         description: Authentication provider or action
 *     responses:
 *       200:
 *         description: Authentication response
 *       501:
 *         description: NextAuth.js not configured
 */
// Temporary placeholder - remove this after configuring auth
export async function GET() {
  return new Response("NextAuth.js not configured yet. Please set up lib/auth.ts", {
    status: 501,
  });
}

export async function POST() {
  return new Response("NextAuth.js not configured yet. Please set up lib/auth.ts", {
    status: 501,
  });
}
