import type { CreateTypeTicketInput } from "../dto/createTypeTicketInput.dto.js";
import { CustomError } from "../errors/index.js";
import type { TicketsRepositoryInterface } from "../interfaces/tickets.repository.interface.js";
import type { TicketTypeModel } from "../models/ticket-type.model.js";
import type { TicketsRepository } from "../repository/tickets.repository.memory.js";


export class TicketsService {

    constructor(
      private ticketsRepository:TicketsRepositoryInterface
    ){}


    //crea un tipo de ticket para asignarlo a un evento
    async createTicketType(input: CreateTypeTicketInput) {
        return await this.ticketsRepository.createTicketType(input);
    }
}