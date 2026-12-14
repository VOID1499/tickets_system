
import type { CreateEventInput } from "../dto/createEventInput.dto.js";
import { CustomError } from "../errors/index.js";
import { type EventRepositoryInterface } from "../interfaces/event.repository.interface.js";
import { EventModel } from "../models/event.model.js";
import { prisma } from "../../prisma/prisma.client.js";

export class EventRepositoryPg implements EventRepositoryInterface {
  
  constructor(){}

  async findOne(id: number): Promise<EventModel | null> {
    const evento = await prisma.event.findFirst({
      where:{
        id:id
      }
    });
    return evento as unknown as EventModel;
  }


  async create(event: CreateEventInput): Promise<EventModel | null> {

    const evento_creado = await prisma.event.create({
      data:{
        name:event.name,
        capacity:event.capacity,
        organizerId:1
      }
    })

    return evento_creado as unknown as EventModel
  }


  async findByOrganizerId(organizerId: number): Promise<EventModel[] | null> {
    
    const eventos_encontrados = await prisma.event.findMany({
      where:{
        organizerId:organizerId
      }
    })
    return eventos_encontrados as unknown as EventModel[];

  }

  async update(event: EventModel): Promise<EventModel | null> {
    
    const evento_actualizado = prisma.event.update({
      where:{
        id:event.id,
        organizerId:event.id
      },
      data:{
        capacity:event.capacity
      }
    })
    
    return evento_actualizado as unknown as EventModel;

  }

}
