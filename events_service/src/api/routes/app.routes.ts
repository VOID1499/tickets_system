import { Router } from "express";

//servicios
import { EventService } from "../../services/event.service.js";

//repositorios
import { EventRepositoryMemory } from "../../repository/event.repository.memory.js";

//enrutadores
import { createEventsRoutes } from "./events.routes.js";
import { EventRepositoryPg } from "../../repository/event.repository-pg.js";


export class AppRoutes{
    
    constructor(){}

    static createAppRoutes():Router{
        const router = Router();
		
		//ruta de prueba
        router.get("/",(req,res)=>{
            res.send("Hola mundo!")
        });

        router.use("/api/events",createEventsRoutes(new EventService(new EventRepositoryPg())));

        
        return router;
    }
}