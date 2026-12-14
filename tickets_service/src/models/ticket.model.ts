export type TicketStatus = "AVAILABLE" | "USED" | "CANCELLED";

export class TicketModel {
    constructor(
        public id: number,
        public code: string,
        public status: TicketStatus,
        public ticketTypeId: number,
        public orderId: number,
        public purchasePrice: number,
        public createdAt: Date,
        public updatedAt: Date
    ) {}
}