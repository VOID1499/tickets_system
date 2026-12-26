import type { SagaStep } from "./interfaces/saga-step.interface";

export class SagaOrchestrator {

    private executeSteps: SagaStep[] = [];

    constructor(
        private steps: SagaStep[]
    ) {}

    public async execute() {
        const results: unknown[] = [];

        try {
            for (const step of this.steps) {
                console.log(`[Saga] Ejecutando ${step.name}`);

                const result = await step.execute();

                if (result === false) {
                    throw new Error(`Fallo en ${step.name}`);
                }

                results.push(result);
                this.executeSteps.push(step);
            }

            return results;

        } catch (error) {
            console.log("[Saga] Error detectado. Iniciando compensación...");

            await this.compensate();

            throw error;
        }
    }

    public async compensate() {
        for (const step of [...this.executeSteps].reverse()) {
            console.log(`[Saga] Compensando ${step.name}`);

            await step.compensate();
        }
    }
}