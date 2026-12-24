import { AppRoutes } from "./api/routes/app.routes.js";
import  { Server } from "./api/httpServer.js";
import { envs } from "./config/envs.js";
import { RedisDatabase } from "./config/redis.js";
import { PrismaDatabase } from "../prisma/prisma.client.js";

import { TicketsRepositoryPg } from "./repository/tickets.repository-pg.js";
import { TicketsService } from "./services/tickets.service.js";
import { EventsClient } from "./clients/events-service/events-service.js";

async function main() {
    try {
        // Infraestructura
        const prismaDatabase = new PrismaDatabase({connectionString: envs.DATABASE_URL});
        //await prismaDatabase.connect();

        const redisDatabase = new RedisDatabase({connectionString:envs.REDIS_URL});
        //await redisDatabase.connect();

        // Repositorios
        const ticketsRepository = new TicketsRepositoryPg(
            prismaDatabase.getClient()
        );

        //Clientes http
        const events_client = new EventsClient("");

        // Servicios
        const ticketsService = new TicketsService(ticketsRepository,events_client);

        // Rutas
        const routes = AppRoutes.createAppRoutes(ticketsService,redisDatabase.getClient());

        // Servidor
        new Server({
            port: envs.PORT,
            routes
        }).start();

    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}

main();