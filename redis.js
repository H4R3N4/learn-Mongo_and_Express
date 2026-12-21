import { createClient } from "redis";

export const redis = createClient(process.env.REDIS_URL);

redis.on("error", (err)=> console.error("Redis: ", err.message));