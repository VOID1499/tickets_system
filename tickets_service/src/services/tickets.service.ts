import { getEventInfo } from "../broker/api.js";
import type { CreateTypeTicketInput } from "../dto/createTypeTicketInput.dto.js";
import { CustomError } from "../errors/index.js";
import type { TicketTypeModel } from "../models/ticket.model.js";
import type { TicketsRepository } from "../repository/tickets.repository.memory.js";


export class TicketsService {

    constructor(
      private ticketsRepository:TicketsRepository
    ){}


    //crea un tipo de ticket para asignarlo a un evento
    async createTicketType(input: CreateTypeTicketInput) {

        const eventId = input.eventId;
        const event = await getEventInfo(eventId);

        // Comprobar nombre duplicado dentro del evento
        const existingTicket = await this.ticketsRepository
            .findByEventIdAndName(eventId, input.name);

        if (existingTicket) {
            throw CustomError.badRequest(
                "Ya existe un tipo de ticket con ese nombre para este evento"
            );
        }

        const tickets = await this.ticketsRepository.findByEventId(eventId);

        const ticketsTotalQty = tickets.reduce(
            (acc, ticket) => acc + ticket.qty,
            0
        );

        if (ticketsTotalQty + input.qty > event.capacity) {
            throw CustomError.badRequest(
                "La cantidad de tickets supera la capacidad del evento"
            );
        }

        return await this.ticketsRepository.create(input);
    }
}