import type { CreateEventInput } from "../dto/createEventInput.dto.js";
import { EventModel } from "../models/event.model.js";

export interface EventRepositoryInterface {
  findOne(id: number): Promise<EventModel | null>;
  create(event: CreateEventInput): Promise<EventModel | null>;
  findByOrganizerId(organizerId: number): Promise<EventModel[] | null>;
  update(event: EventModel): Promise<EventModel | null>;


  //capacidad del evento

  reserveCapacity(eventId:number,qty:number):Promise<void>
  releaseCapacity(eventId:number,qty:number):Promise<void>
}