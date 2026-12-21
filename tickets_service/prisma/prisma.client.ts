import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client";


interface PrismaDatabaseOptions {
    connectionString: string;
}

export class PrismaDatabase {

    private client: PrismaClient;

    constructor(options: PrismaDatabaseOptions) {
        const adapter = new PrismaPg({
            connectionString: options.connectionString
        });

        this.client = new PrismaClient({ adapter });
    }

    getClient(): PrismaClient {
        return this.client;
    }

    async disconnect(): Promise<void> {
        await this.client.$disconnect();
    }

    async connect(): Promise<void> {
        try {
            await this.client.$connect();
            await this.client.$queryRaw`SELECT 1`;
            console.log("PostgreSQL connected successfully");
        } catch (error) {
            throw new Error("Failed to connect to PostgreSQL", { cause: error });
        }
    }
}