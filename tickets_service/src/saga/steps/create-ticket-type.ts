import type { TicketsRepositoryInterface } from "../../interfaces/tickets.repository.interface.js";
import type { CreateTypeTicketInput } from "../../dto/createTypeTicketInput.dto.js";
import type { SagaStep } from "../interfaces/saga-step.interface.js";
import { CustomError } from "../../errors/index.js";
import type { TicketTypeModel } from "../../models/ticket-type.model.js";

export class CreateTicketTypeStep implements SagaStep<TicketTypeModel> {

    name = "Create ticket type";

    private createdTicketType?: TicketTypeModel;

    constructor(
        private ticketRepository: TicketsRepositoryInterface,
        private input: CreateTypeTicketInput
    ) {}

    async execute(): Promise<TicketTypeModel> {
        try {
            const ticketType = await this.ticketRepository.createTicketType(this.input);

            this.createdTicketType = ticketType;

            return ticketType;
        } catch (error) {
            throw CustomError.internal("No se pudo");
        }
    }

    async compensate(): Promise<void> {
        if (!this.createdTicketType) return;

        // Eliminar el tipo de ticket creado.
    }
}