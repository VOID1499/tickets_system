import { Router } from "express";
import { createTicketsRoutes } from "./tickets.routes.js";
import { TicketsService } from "../../services/tickets.service.js";
import { TicketsRepository } from "../../repository/tickets.repository.memory.js";

//servicios

//repositorios

//enrutadores


export class AppRoutes{
    
    constructor(){}

    static createAppRoutes():Router{
        const router = Router();
		
		//ruta de prueba
        router.get("/",(req,res)=>{
            res.send("Hola mundo!")
        });


        //
        router.use("/api/tickets",createTicketsRoutes(new TicketsService(new TicketsRepository())))
        
        return router;
    }
}