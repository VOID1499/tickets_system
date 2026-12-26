import { Router, type Request, type Response } from "express";
import type { EventService } from "../../services/event.service.js";
import { CustomError } from "../../errors/index.js";


export const createEventsRoutes = (eventsService:EventService) => {

    const router = Router();


    //obtener evento por id de evento
    router.get("/:eventId",async (req:Request,res:Response)=>{

        const eventId = req.params.eventId;
        console.log(eventId)
        const data = await eventsService.findEventById(Number(eventId));

        return res.json(data);
    });


    //obtener eventos por id de organizador
   router.get("/", async (req: Request, res: Response) => {
        const organizerId = Number(req.query.organizerId);

        const data = await eventsService.findEventsByOrganizerId(organizerId);

        return res.json(data);
    });

    //crear o genera evento
    router.post("/",async(req:Request,res:Response)=>{

        const body = req.body;
        const data = await eventsService.createEvent(body);

        return res.json(data)

    });


    //actualizar informacion de un evento
    router.put("/:eventId",async(req:Request,res:Response)=>{

        const body = req.body;
        const data = await eventsService.updateEvent(body);

        return res.json(data)

    });

    router.post("/reserve-capacity",async(req:Request,res:Response)=>{
        const body = req.body;
        const data = await eventsService.reserveCapacity(body.eventId,body.qty)
        return res.json(data);
    });


    router.post("/release-capacity",async(req:Request,res:Response)=>{
        const body = req.body;
        const data = await eventsService.releaseCapacity(body.eventId,body.qty)
        return res.json(data);
    });

    return router;
};