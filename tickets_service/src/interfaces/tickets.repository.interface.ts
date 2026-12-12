import type { CreateTypeTicketInput } from "../dto/createTypeTicketInput.dto.js";
import type { TicketTypeModel } from "../models/ticket.model.js";

export interface TicketsRepositoryInterface {

  findOne(id: number): Promise<TicketTypeModel>;
  findByEventId(eventId: number): Promise<TicketTypeModel[]>;
  create(ticket: CreateTypeTicketInput): Promise<TicketTypeModel>;
  update(ticket: TicketTypeModel): Promise<TicketTypeModel>;
  delete(id: number): Promise<void>;
  getTotalQuantityByEventId(eventId: number): Promise<number>;
  findByEventIdAndName(eventId: number, name: string):Promise<TicketTypeModel| undefined>

}