
import type { CreateEventInput } from "../dto/createEventInput.dto.js";
import { CustomError } from "../errors/index.js";
import { type EventRepositoryInterface } from "../interfaces/event.repository.interface.js";
import { EventModel } from "../models/event.model.js";

export class EventRepositoryMemory implements EventRepositoryInterface {

  private events: EventModel[] = [
    {
      id: 1,
      name: "Concierto Rock Festival 2027",
      organizerId: "user-001",
      capacity: 1000,
      status: "PUBLISHED",
    },
    {
      id: 2,
      name: "Conferencia de Tecnología e IA",
      organizerId: "user-002",
      capacity: 300,
      status: "DRAFT",
    },
    {
      id: 3,
      name: "Festival de Música Electrónica",
      organizerId: "user-001",
      capacity: 2500,
      status: "PUBLISHED",
    },
    {
      id: 4,
      name: "Workshop de Desarrollo Backend",
      organizerId: "user-003",
      capacity: 80,
      status: "FINISHED",
    },
    {
      id: 5,
      name: "Feria de Emprendimiento 2027",
      organizerId: "user-002",
      capacity: 500,
      status: "DRAFT",
    },
    {
      id: 6,
      name: "Concierto de Jazz en Vivo",
      organizerId: "user-004",
      capacity: 150,
      status: "CANCELLED",
    },
    {
      id: 7,
      name: "Hackathon Universitaria",
      organizerId: "user-003",
      capacity: 200,
      status: "PUBLISHED",
    },
    {
      id: 8,
      name: "Festival Gastronómico",
      organizerId: "user-001",
      capacity: 700,
      status: "DRAFT",
    },
  ];

  async findOne(id: number): Promise<EventModel> {
    const event = this.events.find(e => e.id === id);

    if (!event) {
      throw CustomError.notFound("Evento no existente");
    }

    return event;
  }

  async create(event: CreateEventInput): Promise<EventModel> {
    const newEvent = new EventModel(
      Math.max(0, ...this.events.map(e => e.id)) + 1,
      event.name,
      event.organizerId,
      event.capacity,
      "DRAFT"
    );

    this.events.push(newEvent);

    return newEvent;
  }

  async findByOrganizerId(organizerId: string): Promise<EventModel[]> {
    return this.events.filter(e => e.organizerId === organizerId);
  }

  async update(event: EventModel): Promise<EventModel> {
    const index = this.events.findIndex(e => e.id === event.id);

    if (index === -1) {
      CustomError.badRequest("El evento no existe")
    }

    this.events[index] = event;

    return event;
  }
}
