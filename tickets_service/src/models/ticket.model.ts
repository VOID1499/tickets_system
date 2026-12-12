export class TicketTypeModel {
  constructor(
    public readonly id: number,
    public readonly eventId: number,
    public name: string,
    public price: number,
    public qty: number
  ) {}
}