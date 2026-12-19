import { EventsClient } from "../clients/events-service/events-service.js";
import type { CreateTypeTicketInput } from "../dto/createTypeTicketInput.dto.js";
import { CustomError } from "../errors/index.js";
import type { TicketsRepositoryInterface } from "../interfaces/tickets.repository.interface.js";
import type { TicketTypeModel } from "../models/ticket-type.model.js";
import { SagaOrchestrator } from "../saga/saga-orchestrator.js";
import { CreateTicketTypeStep } from "../saga/steps/create-ticket-type.js";
import { ReserveCapacityStep } from "../saga/steps/reserve-capacity.js";

export class TicketsService {

    constructor(
      private ticketsRepository:TicketsRepositoryInterface,
      private events_client:EventsClient
    ){
        this.events_client = new EventsClient("http://localhost:3000/api/events");
    }


    // Crea un tipo de ticket para asignarlo a un evento
    async createTicketType(input: CreateTypeTicketInput) {

        const { qty,eventId,price,name } = input;
        
        const steps = [
            new ReserveCapacityStep(this.events_client,eventId,qty)
            ,new CreateTicketTypeStep(this.ticketsRepository,input)
        ];

        const sagaOrchestrator = new SagaOrchestrator(steps);

        await sagaOrchestrator.execute();

        /* Implementacion sin saga
        //Solicitar reserva de capacidad al Events Service
        const reserva = await this.events_client.reserveCapacity(input.eventId,input.qty);
        
        //Crear el tipo de ticket en nuestra propia base de datos
        try {
            return await this.ticketsRepository.createTicketType(input);
        } catch (error) {
            
            // 3. Si falla la creación, liberar la capacidad reservada
            await this.events_client.releaseCapacity(input.eventId,input.qty);
            
            throw CustomError.internal("Error al crear el tipo de ticket")
        }
        **/
    }


    //Buscar los tipos de tickets asignados a un evento
    async findTicketTypesByEventId(eventId:number){
        const tipos_de_tickets = await this.ticketsRepository.findTicketTypesByEventId(eventId);

        return tipos_de_tickets;
    }

}