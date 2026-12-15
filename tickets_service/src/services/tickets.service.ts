import { EventsClient } from "../clients/events-service/events-service.js";
import type { CreateTypeTicketInput } from "../dto/createTypeTicketInput.dto.js";
import { CustomError } from "../errors/index.js";
import type { TicketsRepositoryInterface } from "../interfaces/tickets.repository.interface.js";
import type { TicketTypeModel } from "../models/ticket-type.model.js";

export class TicketsService {

    constructor(
      private ticketsRepository:TicketsRepositoryInterface,
      private events_client:EventsClient
    ){
        this.events_client = new EventsClient("http://localhost:3000/api/events");
    }


    // Crea un tipo de ticket para asignarlo a un evento
    async createTicketType(input: CreateTypeTicketInput) {

        // 1. Solicitar reserva de capacidad al Events Service
        const reserva = await this.events_client.reserveCapacity({
            eventId: input.eventId,
            qty: input.qty
        });

        // 2. Crear el tipo de ticket en nuestra propia base de datos
        try {
            return await this.ticketsRepository.createTicketType(input);
        } catch (error) {

            // 3. Si falla la creación, liberar la capacidad reservada
            await this.events_client.releaseCapacity({
                eventId: input.eventId,
                quantity: input.qty
            });

            throw error;
        }
    }

}