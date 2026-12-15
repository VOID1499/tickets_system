import type { EventStatus } from "../../types/eventStatus.type";

export interface FindEventByIdResponse {
    name:string,
    eventId:number,
    capacity:number,
    status:EventStatus
}


