import { type EventRepositoryInterface } from "../interfaces/event.repository.interface.js";
import { EventModel } from "../models/event.model.js";

export class EventService {

    constructor(
        private eventRepository: EventRepositoryInterface
    ) {}

    public async findEventById(eventId: number) {
        const data = await this.eventRepository.findOne(eventId);
        return data;
    }

    public async createEvent(event: EventModel) {
        const data = await this.eventRepository.create(event);
        return data;
    }

    public async findEventsByOrganizerId(organizerId: number) {
        const data = await this.eventRepository.findByOrganizerId(organizerId);
        return data;
    }

    public async updateEvent(event: EventModel) {
        const data = await this.eventRepository.update(event);
        return data;
    }


    public async reserveCapacity(eventId:number,qty:number){
        const data = await this.eventRepository.reserveCapacity(eventId,qty);
        return data;
    }

    public async releaseCapacity(eventId:number,qty:number){
        const data = await this.eventRepository.releaseCapacity(eventId,qty);
        return data;
    }
}