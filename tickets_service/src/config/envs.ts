import env from "env-var";


export const envs = {

    PORT: env.get("PORT").required().asPortNumber(),
    DATABASE_URL:env.get("DATABASE_URL").required().asString(),
    REDIS_URL:env.get("REDIS_URL").required().asString()

}