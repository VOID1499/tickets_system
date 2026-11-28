import type { CreateEventInput } from "../dto/createEventInput.dto.js";
import { EventModel } from "../models/event.model.js";

export interface EventRepositoryInterface {
  findOne(id: number): Promise<EventModel>;
  create(event: CreateEventInput): Promise<EventModel>;
  findByOrganizerId(organizerId: string): Promise<EventModel[]>;
  update(event: EventModel): Promise<EventModel>;
}