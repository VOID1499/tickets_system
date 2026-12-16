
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



  async reserveCapacity(eventId: number, qty: number):Promise<any> {
    
    console.log(eventId,qty)
    //bloquea la fila para su actualizacion y asi evitar sobre reserva
      const result = await prisma.$queryRaw`
          UPDATE "Event"
          SET "reserved_capacity" = "reserved_capacity" + ${qty}
          WHERE id = ${eventId}
          AND "reserved_capacity" + ${qty} <= capacity
          RETURNING *
      `;

      if (result.length === 0) {
          throw CustomError.badRequest("Capacidad del evento excedida");
      }

      return result[0];
  }


  async releaseCapacity(eventId: number, qty: number): Promise<any> {

      if (qty <= 0) {
          throw CustomError.badRequest("La cantidad debe ser mayor a cero");
      }

      const result = await prisma.$queryRaw`
          UPDATE "Event"
          SET "reserved_capacity" = "reserved_capacity" - ${qty}
          WHERE id = ${eventId}
          AND "reserved_capacity" >= ${qty}
          RETURNING *
      `;

      if (result.length === 0) {
          throw CustomError.badRequest(
              "Evento inexistente o capacidad reservada insuficiente"
          );
      }

      return result[0];
  }

}
