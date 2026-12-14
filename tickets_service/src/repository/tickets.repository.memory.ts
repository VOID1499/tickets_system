
import type { CreateTypeTicketInput } from "../dto/createTypeTicketInput.dto.js";
import type { TicketsRepositoryInterface } from "../interfaces/tickets.repository.interface.js";
import { TicketTypeModel } from "../models/ticket-type.model.js";

export class TicketsRepository implements TicketsRepositoryInterface {

    private ticketsTypeList: TicketTypeModel[] = [
        new TicketTypeModel(1, 1, "General", 15000, 500),
        new TicketTypeModel(2, 1, "VIP", 35000, 300),
        new TicketTypeModel(3, 1, "Backstage", 80000, 100),

        new TicketTypeModel(4, 2, "General", 10000, 200),
        new TicketTypeModel(5, 2, "Premium", 25000, 100),

        new TicketTypeModel(6, 3, "General", 20000, 1500),
        new TicketTypeModel(7, 3, "VIP", 45000, 700),
        new TicketTypeModel(8, 3, "Backstage", 100000, 300),

        new TicketTypeModel(9, 4, "Participante", 15000, 80),

        new TicketTypeModel(10, 5, "General", 5000, 400),
        new TicketTypeModel(11, 5, "Emprendedor", 15000, 100),

        new TicketTypeModel(12, 6, "General", 12000, 100),
        new TicketTypeModel(13, 6, "Preferencial", 25000, 50),

        new TicketTypeModel(14, 7, "Estudiante", 0, 150),
        new TicketTypeModel(15, 7, "Profesional", 10000, 50),

        new TicketTypeModel(16, 8, "General", 8000, 500),
        new TicketTypeModel(17, 8, "Degustación Premium", 20000, 200),
    ];

    async findOne(id: number): Promise<TicketTypeModel> {
        const ticket = this.ticketsTypeList.find(
            ticket => ticket.id === id
        );

        if (!ticket) {
            throw new Error(`Ticket type with id ${id} not found`);
        }

        return ticket;
    }

    // Buscar los tipos de tickets de un evento
    async findByEventId(eventId: number): Promise<TicketTypeModel[]> {
        return this.ticketsTypeList.filter(
            ticket => ticket.eventId === eventId
        );
    }

    async create(ticket: CreateTypeTicketInput): Promise<TicketTypeModel> {
        const nextId = this.ticketsTypeList.length > 0
            ? Math.max(...this.ticketsTypeList.map(t => t.id)) + 1
            : 1;

        const newTicket = new TicketTypeModel(
            nextId,
            ticket.eventId,
            ticket.name,
            ticket.price,
            ticket.qty
        );

        this.ticketsTypeList.push(newTicket);

        return newTicket;
    }

    async update(ticket: TicketTypeModel): Promise<TicketTypeModel> {
        const index = this.ticketsTypeList.findIndex(
            item => item.id === ticket.id
        );

        if (index === -1) {
            throw new Error(`Ticket type with id ${ticket.id} not found`);
        }

        this.ticketsTypeList[index] = ticket;

        return ticket;
    }

    async delete(id: number): Promise<void> {
        const index = this.ticketsTypeList.findIndex(
            ticket => ticket.id === id
        );

        if (index === -1) {
            throw new Error(`Ticket type with id ${id} not found`);
        }

        this.ticketsTypeList.splice(index, 1);
    }

    async getTotalQuantityByEventId(eventId: number): Promise<number> {
        return this.ticketsTypeList
            .filter(ticket => ticket.eventId === eventId)
            .reduce((total, ticket) => total + ticket.qty, 0);
    }

    async findByEventIdAndName(eventId: number, name: string):Promise<TicketTypeModel | undefined> {
        return this.ticketsTypeList.find(
            ticket =>
                ticket.eventId === eventId &&
                ticket.name.toLowerCase() === name.toLowerCase()
        );
    }

}
