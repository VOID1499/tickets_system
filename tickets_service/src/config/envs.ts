import env from "env-var";


export const envs = {

    PORT: env.get("PORT").required().asPortNumber(),
    //DATABASE_URL:env.get("DATABASE_URL").required().asString()
    EVENTS_SERVICE_URL:env.get("EVENTS_SERVICE_URL").required().asString(),
    
    // Kafka
    // Identificador de la aplicación cliente
    CLIENT_ID: env.get("CLIENT_ID").required().asString(),

    // Identificador del grupo de consumidores
    GROUP_ID: env.get("GROUP_ID").required().asString(),

    //brokers
    BROKERS: env.get("BROKERS").required().asArray(),

}