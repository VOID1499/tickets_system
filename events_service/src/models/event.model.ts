import { type EventStatus } from "../types/eventStatus.type.js";

export class EventModel {
  constructor(
    public readonly id: number,
    public name: string,
    public readonly organizerId: string,
    public capacity: number,
    public status: EventStatus = "DRAFT",
  ) {}


  

  

}