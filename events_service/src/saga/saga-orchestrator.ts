import type { SagaStep } from "./interfaces/saga-step.interface";

export class SagaOrchestrator {

    
    constructor(
        private steps:SagaStep[],
        private executeSteps:SagaStep[]
    ){}

    public async execute(){
        for(const step of this.steps){
            try {
                console.log(`[Saga] Ejecutando ${step.name}`);

                const succes = await step.execute();
                if(!succes) throw new Error(`Fallo en ${step.name}`);
                this.executeSteps.push(step)
            } catch (error) {
                console.log(`[Saga] Error detectado .Iniciando compensacion ...`)
                await this.compensate();
                throw error;
            }
        }
    }

    public async compensate(){
        for(const step  of this.executeSteps.reverse()){
            console.log(`[Saga] compensando ${step.name}`);
            await step.compensate();
        
        }
    }


}