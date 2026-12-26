import type { Request, Response, NextFunction } from "express";
import { createHash } from "node:crypto";
import type { IdempotencyRecord } from "../../interfaces/idempotency.record.interface";
import type { RedisClientType } from "redis";

const TTL = 60 * 60 * 24; // 24 horas

export const createIdempotencyMiddleware = (redis: RedisClientType) => {

    return async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            //ignorar las peticiones con metodos distintos a POST
            if (req.method !== "POST") {
                return next();
            }

            //recuperar el header de idempotencia
            const key = req.headers["idempotency-key"];

            //si no existe retorna 400
            if (!key || typeof key !== "string") {
                return res.status(400).json({
                    message: "Idempotency-Key header is required"
                });
            }

            // Generamos una huella del payload
            const hash = createHash("sha256")
                .update(JSON.stringify(req.body ?? {}))
                .digest("hex");

            // Namespace por endpoint y clave  
            const redisKey = `idempotency:${req.baseUrl}${req.path}:${key}`;

            const record: IdempotencyRecord = {
                state: "IN_PROGRESS",
                hash
            };

            // Se intenta crear un registro con dicha clave
            const acquired = await redis.set(
                redisKey,
                JSON.stringify(record),
                {
                    NX: true,
                    EX: TTL
                }
            );


            //si es distinto de null (osea existe dentro de los registros de redis)
            //en caso de que el registro existe se comprueban los siguientes casos
            if (!acquired) {
                //se obtiene el registro
                const cached = await redis.get(redisKey);

                //comprueba si aun sigue el registro y no se borro (ya sea por que expiro o de forma intencional)
                if (!cached) {
                    return res.status(409).json({
                        message: "Request already processing"
                    });
                }

                //Se deserealiza la respuesta guardada en redis
                const previous: IdempotencyRecord = JSON.parse(cached);

                //se comprueba la searilzacion completa sea igual
                //ya que la misma llave puede usarse con un payload distinto
                if (previous.hash !== hash) {
                    return res.status(422).json({
                        message: "Idempotency-Key already used with another payload"
                    });
                }

                //si la peticion esta en IN_PROGRESS
                //significa que ya esta siendo procesada por una peticion hecha anteriormente
                if (previous.state === "IN_PROGRESS") {
                    return res.status(409).json({
                        message: "Request already processing"
                    });
                }

                //se retorna la respuesta cacheada
                return res
                    .status(previous.status ?? 200)
                    .json(JSON.parse(previous.body ?? "null"));
            }

            // Interceptamos la respuesta JSON para almacenarla en Redis.

            // Guardamos una referencia al método original de Express.
            // Utilizamos bind(res) para conservar el contexto del objeto Response.
            const originalJson = res.json.bind(res);

            // Reemplazamos temporalmente res.json() por nuestra propia implementación.
            // Cuando el controlador intente enviar una respuesta JSON,
            // primero pasará por esta función interceptora.
            res.json = ((body: unknown) => {

                console.log(`Body final ${body}`)
                // Recuperamos el código HTTP que estableció el controlador.
                const status = res.statusCode;

                // Función encargada de persistir el resultado de la petición en Redis.
                const saveResponse = async () => {

                    // Si el endpoint devuelve un error del servidor (5xx),
                    // eliminamos la clave de idempotencia.
                    // Esto permite que el cliente pueda volver a intentar la operación,
                    // ya que no queremos almacenar como resultado definitivo un error 5xx.
                    if (status >= 500) {
                        await redis.del(redisKey);
                        return;
                    }

                    // Construimos el registro definitivo de idempotencia.
                    // Guardamos el estado DONE para indicar que la petición terminó,
                    // el hash del payload para validar futuras solicitudes,
                    // el código HTTP y el cuerpo de la respuesta.
                    const completed: IdempotencyRecord = {
                        state: "DONE",
                        hash,
                        status,
                        body: JSON.stringify(body)
                    };

                    // Persistimos el resultado completo en Redis.
                    // Renovamos el TTL para conservar la respuesta durante 24 horas.
                    await redis.set(
                        redisKey,
                        JSON.stringify(completed),
                        { EX: TTL }
                    );
                };

                // Ejecutamos el almacenamiento de forma asíncrona.
                // Esperamos a que Redis confirme que guardó el resultado
                // antes de enviar la respuesta al cliente.
                void saveResponse()

                    // Una vez almacenado correctamente el resultado,
                    // ejecutamos el res.json() original de Express.
                    // De esta manera enviamos al cliente la respuesta del controlador.
                    .then(() => originalJson(body))

                    // Si falla el almacenamiento en Redis,
                    // evitamos enviar una respuesta exitosa sin haber persistido
                    // previamente el resultado de idempotencia.
                    .catch((error) => {
                        console.error("[Idempotency] Error:", error);

                        // Comprobamos que Express todavía no haya enviado los headers.
                        if (!res.headersSent) {

                            // Informamos que no fue posible persistir el resultado.
                            return res.status(503).json({
                                message: "Unable to persist idempotency result"
                            });
                        }
                    });

                // Devolvemos el objeto Response para mantener
                // el comportamiento esperado de res.json() en Express.
                return res;

            }) as typeof res.json;

            // Permitimos que Express continúe hacia el siguiente middleware
            // o controlador, que será quien genere la respuesta interceptada.
            next();

        } catch (error) {
            next(error);
        }
    }

}
