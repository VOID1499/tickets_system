import axios from "axios"
import type { FindEventByIdResponse } from "./events-service.interface";
import { CustomError } from "../../errors";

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

    try {
      const { data } = await axios.post<any>(`${this.baseUrl}/reserve-capacity`,
            {
              eventId:id,
              qty:qty
            }
          );

      return data;
    } catch (error) {
      throw CustomError.badRequest("No se pudo reservar la capacidad para el ticket");
    }

    
  }


  async releaseCapacity(id: number,qty:number): Promise<any> {
      const { data } = await axios.post<any>(`${this.baseUrl}/release-capacity`,
        {
          eventId:id,
          qty:qty
        }
      );

      return data;
  }


}