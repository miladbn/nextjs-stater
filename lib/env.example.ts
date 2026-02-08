/**
 * Environment Variables Validation
 * 
 * This file demonstrates how to validate environment variables using Zod.
 * Copy this to lib/env.ts and uncomment/modify as needed.
 */

import { z } from "zod";

// Define your environment schema
const envSchema = z.object({
  // Database
  MONGODB_URI: z.string().url().min(1),
  
  // Authentication (NextAuth.js example)
  NEXTAUTH_URL: z.string().url().optional(),
  NEXTAUTH_SECRET: z.string().min(1).optional(),
  
  // API Keys
  RESEND_API_KEY: z.string().min(1).optional(),
  
  // Redis (Upstash)
  UPSTASH_REDIS_REST_URL: z.string().url().optional(),
  UPSTASH_REDIS_REST_TOKEN: z.string().min(1).optional(),
  
  // Node Environment
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
});

// Validate and export
// const env = envSchema.parse(process.env);
// export default env;

// Usage in your code:
// import env from "@/lib/env";
// const dbUrl = env.MONGODB_URI;
