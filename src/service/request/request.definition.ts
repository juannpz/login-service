import { ContextVariables, ServerBuilder } from "@juannpz/deno-service-tools";
import { ServiceConfig } from "../service.definition.ts";
import { loginRequest } from "./v1/auth/login.request.ts";

export interface ExtendedContextVariables extends ContextVariables {
    userId: number;
}

export function addRequest(
    server: ServerBuilder<ExtendedContextVariables>,
    _config: ServiceConfig,
) {
    addLoginRequest(server);
}

const authRequest = [loginRequest];

function addLoginRequest(
    server: ServerBuilder<ExtendedContextVariables>,
) {
    server.group("/v1", (app) => {
        authRequest.forEach((request) => {
            request.register(app);
        });
    });
}
