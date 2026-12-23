import type { SagaStep } from "./interfaces/saga-step.interface";
import type { SagaRepository } from "./saga.repository";

import { SagaStatus } from "./enums/saga-status.enum";
import { StepStatus } from "./enums/step-status.enum";


export class SagaOrchestrator {

    constructor(
        private steps: SagaStep[],
        private repository: SagaRepository
    ) {}

    // Iniciar una Saga nueva
    public async start(
        sagaId: string,
        idempotencyKey: string
    ) {
        await this.repository.create({
            id: sagaId,
            idempotencyKey,
            status: SagaStatus.RUNNING,
            steps: this.steps.map(step => ({
                name: step.name,
                status: StepStatus.PENDING
            }))
        });

        return this.execute(sagaId);
    }

    // Recuperar una Saga existente
    public async resume(sagaId: string) {
        const saga = await this.repository.findById(sagaId);

        if (!saga) {
            throw new Error("Saga no encontrada");
        }

        if (saga.status === SagaStatus.COMPENSATING) {
            return this.compensate(sagaId);
        }

        if (saga.status !== SagaStatus.RUNNING) {
            throw new Error(`No se puede recuperar una Saga ${saga.status}`);
        }

        return this.execute(sagaId);
    }

    // Ejecutar los pasos pendientes
    private async execute(sagaId: string) {

        for (const step of this.steps) {

            const saga = await this.repository.findById(sagaId);

            const persistedStep = saga?.steps.find(
                item => item.name === step.name
            );

            if (!persistedStep ||
                persistedStep.status === StepStatus.COMPLETED) {
                continue;
            }

            try {
                console.log(`[Saga] Ejecutando ${step.name}`);

                await this.repository.updateStep(
                    sagaId,
                    step.name,
                    StepStatus.PROCESSING
                );

                const success = await step.execute();

                if (!success) {
                    throw new Error(`Falló ${step.name}`);
                }

                await this.repository.updateStep(
                    sagaId,
                    step.name,
                    StepStatus.COMPLETED
                );

            } catch (error) {

                await this.repository.updateStep(
                    sagaId,
                    step.name,
                    StepStatus.FAILED
                );

                await this.repository.updateStatus(
                    sagaId,
                    SagaStatus.COMPENSATING
                );

                await this.compensate(sagaId);

                throw error;
            }
        }

        await this.repository.updateStatus(
            sagaId,
            SagaStatus.COMPLETED
        );
    }

    // Compensar pasos completados en orden inverso
    private async compensate(sagaId: string) {

        const saga = await this.repository.findById(sagaId);

        if (!saga) {
            throw new Error("Saga no encontrada");
        }

        const completedSteps = [...this.steps]
            .filter(step => {
                const persisted = saga.steps.find(
                    item => item.name === step.name
                );

                return persisted?.status === StepStatus.COMPLETED;
            })
            .reverse();

        for (const step of completedSteps) {
            try {
                console.log(`[Saga] Compensando ${step.name}`);

                await this.repository.updateStep(
                    sagaId,
                    step.name,
                    StepStatus.COMPENSATING
                );

                await step.compensate();

                await this.repository.updateStep(
                    sagaId,
                    step.name,
                    StepStatus.COMPENSATED
                );

            } catch (error) {
                console.error(
                    `[Saga] Falló compensación de ${step.name}`,
                    error
                );

                // Se conserva COMPENSATING para recuperarla después.
                throw error;
            }
        }

        await this.repository.updateStatus(
            sagaId,
            SagaStatus.COMPENSATED
        );
    }
}