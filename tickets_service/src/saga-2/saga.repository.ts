import type { SagaExecution } from "./interfaces/saga-execution.interface";
import { SagaStatus } from "./enums/saga-status.enum";
import { StepStatus } from "./enums/step-status.enum";

export interface SagaRepository {

    create(saga: SagaExecution): Promise<void>;

    findById(id: string): Promise<SagaExecution | null>;

    updateStatus(
        id: string,
        status: SagaStatus
    ): Promise<void>;

    updateStep(
        sagaId: string,
        stepName: string,
        status: StepStatus
    ): Promise<void>;

}