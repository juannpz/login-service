import { ContextVariables, ServerBuilder } from "@juannpz/deno-service-tools";
import { loginRequest } from "./v1/login/login.request.ts";
import { ServiceConfig } from "../service.definition.ts";

export interface ExtendedContextVariables extends ContextVariables {
    userId: number;
}

export function addRequest(
    server: ServerBuilder<ExtendedContextVariables>,
    _config: ServiceConfig,
) {
    addUserRequest(server);
}

const userRequest = [loginRequest];

function addUserRequest(
    server: ServerBuilder<ExtendedContextVariables>,
) {
    server.group("/v1", (app) => {
        userRequest.forEach((request) => {
            request.register(app);
        });
    });
}
