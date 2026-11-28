import { Router, type Request, type Response } from "express";
import type { EventService } from "../../services/event.service.js";
import { CustomError } from "../../errors/index.js";


export const createEventsRoutes = (eventsService:EventService) => {

    const router = Router();


    router.get("/:eventId",async (req:Request,res:Response)=>{

        const eventId = req.params.eventId;

        const data = await eventsService.finEventById(Number(eventId));

        return res.json(data);
    });


    return router;
};