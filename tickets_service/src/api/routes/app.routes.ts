import { Router } from "express";
import { createTicketsRoutes } from "./tickets.routes.js";
import type { TicketsService } from "../../services/tickets.service.js";

export class AppRoutes {

    static createAppRoutes(ticketsService: TicketsService): Router {
        const router = Router();

        router.get("/", (req, res) => {
            res.send("Hola mundo!");
        });

        router.use(
            "/api/tickets",
            createTicketsRoutes(ticketsService)
        );

        return router;
    }
}