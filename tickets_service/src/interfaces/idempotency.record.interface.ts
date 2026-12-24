export interface IdempotencyRecord {
    state: "IN_PROGRESS" | "DONE";
    hash: string;
    status?: number;
    body?: string;
}