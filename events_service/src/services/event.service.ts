import { type EventRepositoryInterface } from "../interfaces/event.repository.interface.js";
import { EventModel } from "../models/event.model.js";

export class EventService {

    constructor(
        private repository: EventRepositoryInterface
    ) {}

    public async findEventById(eventId: number) {
        const data = await this.repository.findOne(eventId);

        return data;
    }

    public async createEvent(event: EventModel) {
        const data = await this.repository.create(event);

        return data;
    }

    public async findEventsByOrganizerId(organizerId: string) {
        const data = await this.repository.findByOrganizerId(organizerId);

        return data;
    }

    public async updateEvent(event: EventModel) {
        const data = await this.repository.update(event);

        return data;
    }
}