import type { CreateTypeTicketInput } from "../dto/createTypeTicketInput.dto.js";
import type { TicketTypeModel } from "../models/ticket-type.model.js";
import type { TicketModel } from "../models/ticket.model.js";

export interface TicketsRepositoryInterface {

    // ==========================
    // TICKET TYPES
    // ==========================

    createTicketType(data: CreateTypeTicketInput): Promise<TicketTypeModel>;

    findTicketTypeById(id: number): Promise<TicketTypeModel | null>;

    findTicketTypesByEventId(eventId: number): Promise<TicketTypeModel[]>;

    updateTicketType(id: number, data: Partial<CreateTypeTicketInput>): Promise<TicketTypeModel | null>;

    deleteTicketType(id: number): Promise<void>;


    // ==========================
    // TICKETS
    // ==========================

    createTicket(data: Partial<TicketModel>): Promise<TicketModel>;

    findTicketById(id: number): Promise<TicketModel | null>;

    findTicketByCode(code: string): Promise<TicketModel | null>;

    findTicketsByTicketTypeId(ticketTypeId: number): Promise<TicketModel[]>;

    findTicketsByOrderId(orderId: number): Promise<TicketModel[]>;

    updateTicketStatus(id: number, status: TicketModel["status"]): Promise<TicketModel | null>;

    deleteTicket(id: number): Promise<void>;
}