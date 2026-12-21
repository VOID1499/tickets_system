import type { Request, Response, NextFunction } from "express";
import { CustomError } from "../../errors";

export const IdempotencyKeyInterceptor = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const idempotencyKey = req.headers["idempotency-key"];
    console.log(`Idempontenci Key : ${idempotencyKey}`)
    if (!idempotencyKey || typeof idempotencyKey !== "string") {
        throw CustomError.badRequest("Idempotency-Key header is required")
    }

    req.idempotencyKey = idempotencyKey;

    next();
};