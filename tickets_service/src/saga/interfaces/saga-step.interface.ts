export interface SagaStep<T = unknown> {
    name: string;
    execute(): Promise<T>;
    compensate(): Promise<void>;
}