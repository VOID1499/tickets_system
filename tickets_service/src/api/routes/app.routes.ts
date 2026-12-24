import { Router } from "express";
import { createTicketsRoutes } from "./tickets.routes.js";
import type { TicketsService } from "../../services/tickets.service.js";
import type { RedisClientType } from "redis";
import { createIdempotencyMiddleware } from "../middlewares/idempotency.middleware.js";

export class AppRoutes {

    static createAppRoutes(ticketsService: TicketsService,redis:RedisClientType): Router {
        const router = Router();

        router.get("/", (req, res) => {
            res.send("Hola mundo!");
        });


        //rutas de tickets
        router.use(
            "/api/tickets",
            createIdempotencyMiddleware(redis),
            createTicketsRoutes(ticketsService)
        );

        return router;
    }
}