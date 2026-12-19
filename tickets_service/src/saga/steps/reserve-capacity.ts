import { EventsClient } from "../../clients/events-service/events-service";
import type { SagaStep } from "../interfaces/saga-step.interface.js";

export class ReserveCapacityStep implements SagaStep {

    name = "Reserve capacity";

    constructor(
        private eventsClient: EventsClient,
        private eventId: number,
        private qty: number
    ) {}

    async execute(): Promise<boolean> {
        await this.eventsClient.reserveCapacity(
            this.eventId,
            this.qty
        );

        return true;
    }

    async compensate(): Promise<void> {
        await this.eventsClient.releaseCapacity(
            this.eventId,
            this.qty
        );
    }
}