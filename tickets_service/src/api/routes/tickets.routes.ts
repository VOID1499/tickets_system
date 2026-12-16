import { Router, type Request, type Response } from "express";
import { CustomError } from "../../errors/index.js";
import type { TicketsService } from "../../services/tickets.service.js";


export const createTicketsRoutes = (ticketService:TicketsService) => {

    const router = Router();

    router.post("/",async(req:Request,res:Response)=>{
        const body = req.body;
        const data = await ticketService.createTicketType(body);
        return res.json(data)

    });


    router.get("/ticket-types/event/:eventId",async(req:Request,res:Response)=>{
        const eventId = Number(req.params.eventId);

        
        const data = await ticketService.findTicketTypesByEventId(eventId)
        return res.json(data)
    });
  


    return router;
};