import type { TicketsRepositoryInterface } from "../../interfaces/tickets.repository.interface.js";
import type { CreateTypeTicketInput } from "../../dto/createTypeTicketInput.dto.js";
import type { SagaStep } from "../interfaces/saga-step.interface.js";
import { CustomError } from "../../errors/index.js";

export class CreateTicketTypeStep implements SagaStep {

    name = "Create ticket type";

    constructor(
        private ticketRepository: TicketsRepositoryInterface,
        private input: CreateTypeTicketInput
    ) {}

    async execute(): Promise<boolean> {
        try {
            await this.ticketRepository.createTicketType(this.input);
            return true;
        } catch (error) {
            throw CustomError.internal("No se pudo")            
        }
    }

    async compensate(): Promise<void> {
        // Eliminar el tipo de ticket creado.
        
    }
}