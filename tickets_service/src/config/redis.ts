import { createClient, type RedisClientType } from "redis";
import { envs } from "./envs";
import { CustomError } from "../errors";

interface RedisDatabaseOptions {
    connectionString: string;
}


export class RedisDatabase {

    private client: RedisClientType;

    constructor(options:RedisDatabaseOptions){
        this.client = createClient({
            url: options.connectionString
        });

        this.client.on("error", (err) => {
           console.error("Redis connection error:", err);
        });
    }

    async connect(): Promise<void> {
        try {
            await this.client.connect();

            console.log("Redis connected successfully");

        } catch (error) {
           throw CustomError.internal("Error connecting to Redis");
        }
    }

    async disconnect(): Promise<void> {
        if (this.client.isOpen) {
            await this.client.quit();
        }
    }

    getClient(): RedisClientType {
        return this.client;
    }
}