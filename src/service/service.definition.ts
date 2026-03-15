import { Payload } from "@juannpz/deno-service-tools";

export interface JWTPayload extends Payload {
    userId: number;
}

export interface ServiceConfig {
    servicesEntrypoints: ServicesEntrypoints;
    authConfig: ServiceAuthConfig;
	networkConfig: NetworkConfig;
}

export interface ServicesEntrypoints {
    SESSION_SERVICE: string;
    CRUD_SERVICE: string;
}

export interface ServiceAuthConfig {
    SERVICE_AUTH_USER_ID: string;
    SERVICE_AUTH_ROLE: string;
    SERVICE_AUTH_PUBLIC_KEY: string;
}

export interface NetworkConfig {
	PORT: string
}