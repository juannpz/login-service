import { ServiceAuthConfig, ServiceConfig, ServicesEntrypoints } from "./service.definition.ts";
import { checkEnv } from "@juannpz/deno-service-tools";

function getConfig() {
    const config: ServiceConfig = {
        servicesEntrypoints: getServicesEntrypoints(),
        authConfig: getServiceAuthConfig(),
    };

    return checkEnv(config);
}

function getServicesEntrypoints(): ServicesEntrypoints {
    return {
        SESSION_SERVICE: Deno.env.get("SESSION_SERVICE") ?? "",
        CRUD_SERVICE: Deno.env.get("CRUD_SERVICE") ?? "",
    };
}

function getServiceAuthConfig(): ServiceAuthConfig {
    return {
        SERVICE_AUTH_USER_ID: Deno.env.get("SERVICE_AUTH_USER_ID") ?? "",
        SERVICE_AUTH_ROLE: Deno.env.get("SERVICE_AUTH_ROLE") ?? "",
        SERVICE_AUTH_PUBLIC_KEY: Deno.env.get("SERVICE_AUTH_PUBLIC_KEY") ?? "",
    };
}

export const SERVICE_CONFIG = getConfig();
