import { StepStatus } from "../enums/step-status.enum";

export interface SagaStep {
    name: string;
    status: StepStatus;
    idempotencyKey?: string;

    execute(): Promise<boolean>;
    compensate(): Promise<void>;
}