import type { Request, Response, NextFunction } from "express";
import { CustomError } from "../../errors/index.js";
import axios from "axios";

export const ErrorHandlerMiddleware = (
    err: unknown,
    req: Request,
    res: Response,
    next: NextFunction
) => {

    console.error(err);

    if (err instanceof CustomError) {
        return res.status(err.statusCode).json({
            error: err.message
        });
    }

    if (axios.isAxiosError(err)) {

        // Problemas de conexión con otro servicio
        if (
            ["ECONNREFUSED", "ETIMEDOUT", "ECONNABORTED", "ENOTFOUND"]
                .includes(err.code ?? "")
        ) {
            return res.status(503).json({
                error: "External service unavailable"
            });
        }

        // El servicio externo respondió con un error HTTP
        if (err.response) {
            return res.status(502).json({
                error: "External service returned an error",
                status: err.response.status
            });
        }
    }

    return res.status(500).json({
        error: "Internal server error"
    });
};