import type { CreateTypeTicketInput } from "../dto/createTypeTicketInput.dto.js";
import type { TicketsRepositoryInterface } from "../interfaces/tickets.repository.interface.js";
import type { TicketModel } from "../models/ticket.model.js";
import type { TicketTypeModel } from "../models/ticket-type.model.js";
import { prisma } from "../../prisma/prisma.client.js";

export class TicketsRepositoryPg implements TicketsRepositoryInterface {
    
    //crea un tipo de ticket
    async createTicketType(data: CreateTypeTicketInput): Promise<TicketTypeModel> {
        
        const tipo_de_ticket = await prisma.ticketType.create({
            data:{
                name:data.name,
                qty:data.qty,
                price:data.price,
                eventId:data.eventId
            }
        })

        return tipo_de_ticket as unknown as TicketTypeModel;
        
    }

    async findTicketTypeById(id: number): Promise<TicketTypeModel | null> {
        const tipo_de_ticket = await prisma.ticketType.findFirst({
            where:{
                id:id
            }
        })


        return tipo_de_ticket as unknown as TicketTypeModel;
    }

    //buscar tipos de tickets asociados a un evento
    async findTicketTypesByEventId(eventId: number): Promise<TicketTypeModel[]> {
        const tipos_de_ticket = await prisma.ticketType.findMany({
            where:{
                eventId:eventId
            }
        })

        return tipos_de_ticket as unknown as TicketTypeModel[];
    }

    updateTicketType(id: number, data: Partial<CreateTypeTicketInput>): Promise<TicketTypeModel | null> {
        throw new Error("Method not implemented.");
    }
    deleteTicketType(id: number): Promise<void> {
        throw new Error("Method not implemented.");
    }
    createTicket(data: Partial<TicketModel>): Promise<TicketModel> {
        throw new Error("Method not implemented.");
    }
    findTicketById(id: number): Promise<TicketModel | null> {
        throw new Error("Method not implemented.");
    }
    findTicketByCode(code: string): Promise<TicketModel | null> {
        throw new Error("Method not implemented.");
    }
    findTicketsByTicketTypeId(ticketTypeId: number): Promise<TicketModel[]> {
        throw new Error("Method not implemented.");
    }
    findTicketsByOrderId(orderId: number): Promise<TicketModel[]> {
        throw new Error("Method not implemented.");
    }
    updateTicketStatus(id: number, status: TicketModel["status"]): Promise<TicketModel | null> {
        throw new Error("Method not implemented.");
    }
    deleteTicket(id: number): Promise<void> {
        throw new Error("Method not implemented.");
    }

}