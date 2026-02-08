import { z } from "zod";

/**
 * Environment Variables Validation
 * Validates all environment variables at startup using Zod
 */
const envSchema = z.object({
  // Database
  MONGODB_URI: z.string().url().min(1),
  
  // NextAuth.js Authentication
  NEXTAUTH_URL: z.string().url().optional(),
  NEXTAUTH_SECRET: z.string().min(1).optional(),
  
  // Email Service (Resend)
  RESEND_API_KEY: z.string().min(1).optional(),
  
  // Redis (Upstash)
  UPSTASH_REDIS_REST_URL: z.string().url().optional(),
  UPSTASH_REDIS_REST_TOKEN: z.string().min(1).optional(),
  
  // Node Environment
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  
  // Add more environment variables as needed
});

/**
 * Validated environment variables
 * This will throw an error if any required env vars are missing or invalid
 */
function getEnv() {
  const parsed = envSchema.safeParse(process.env);
  
  if (!parsed.success) {
    console.error("❌ Invalid environment variables:");
    console.error(parsed.error.flatten().fieldErrors);
    throw new Error("Invalid environment variables");
  }
  
  return parsed.data;
}

export const env = getEnv();
