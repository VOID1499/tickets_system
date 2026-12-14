
import type { CreateEventInput } from "../dto/createEventInput.dto.js";
import { CustomError } from "../errors/index.js";
import { type EventRepositoryInterface } from "../interfaces/event.repository.interface.js";
import { EventModel } from "../models/event.model.js";
import { prisma } from "../../prisma/prisma.client.js";

export class EventRepositoryMemory implements EventRepositoryInterface {


  async findOne(id: number): Promise<EventModel> {
    const evento = prisma.event.findFirst({
        where:{id:id}
    });
    

    return evento;
  }

  async create(event: CreateEventInput): Promise<EventModel> {

  }

  async findByOrganizerId(organizerId: string): Promise<EventModel[]> {

  }

  async update(event: EventModel): Promise<EventModel> {
  
  }
}
