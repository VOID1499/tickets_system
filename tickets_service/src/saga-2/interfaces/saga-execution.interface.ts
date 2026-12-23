import type { SagaStep } from "./saga-step.interface";
import { SagaStatus } from "../enums/saga-status.enum";


export interface SagaExecution {
    id: string;
    idempotencyKey: string;
    status: SagaStatus;
    steps: SagaStep[];
}