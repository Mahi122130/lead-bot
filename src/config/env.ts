import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();


const envSchema = z.object({

    NODE_ENV: z
        .enum([
            "development",
            "production",
            "test"
        ])
        .default("development"),


    BOT_TOKEN: z
        .string()
        .min(1, "Telegram bot token is required"),


    MONGODB_URI: z
        .string()
        .min(1, "MongoDB URI is required"),


    REDIS_HOST: z
        .string()
        .default("localhost"),


    REDIS_PORT: z
        .string()
        .transform(Number)
        .default(6379),


    LOG_LEVEL: z
        .string()
        .default("info")

});


export const env = envSchema.parse(process.env);