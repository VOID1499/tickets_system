import axios from "axios"
import type { FindEventByIdResponse } from "./events-service.interface";

export class EventsClient {

  constructor(
    private readonly baseUrl: string
  ) {}


  async findEventById(id: number): Promise<FindEventByIdResponse> {
    const { data } = await axios.get<FindEventByIdResponse>(
        `${this.baseUrl}/${id}`
    );

    return data;
  }
  

   async reserveCapacity(id: number,qty:number): Promise<any> {
    const { data } = await axios.post<any>(`${this.baseUrl}/reserve-capacity`,
      {
        eventId:id,
        qty:qty
      }
    );

    return data;
  }

}