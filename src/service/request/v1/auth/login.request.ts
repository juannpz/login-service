import { SERVICE_CONFIG } from "../../../service.config.ts";
import { ExtendedContextVariables } from "../../request.definition.ts";
import {
    buildRequestResponse,
    Router,
    safeFetch,
    ServiceTokenManager,
    ValidationResult,
} from "@juannpz/deno-service-tools";
import { buildAuthHeaders } from "../../request.util.ts";

interface Body extends Record<string, unknown> {
    email: string;
    password: string;
}

interface CreateSessionResult {
    jwt: string;
}

export const loginRequest = Router.post<ExtendedContextVariables>("/login")
    .describe("Generate valid session")
    .body<Body>()
    .validateBody(validateBody)
    .headerParam("Authorization")
    .withVariables<ExtendedContextVariables>()
    .handler(async (context) => {
        const { email, password } = context.body;

        const getTokenResult = await ServiceTokenManager.getValidToken();

        if (!getTokenResult.ok) {
            const response = buildRequestResponse(getTokenResult);

            return context.c.json(response, response.code);
        }

        const createSessionResult = await safeFetch<CreateSessionResult>(
            fetch(`${SERVICE_CONFIG.servicesEntrypoints.SESSION_SERVICE}/v1/session/create`, {
				headers: {
					...buildAuthHeaders(getTokenResult.value),
					'Content-Type': 'application/json' 
				},
				method: "POST",
                body: JSON.stringify({
                    email,
                    password,
                }),
            }),
        );

        if (!createSessionResult.ok) {
            console.error(createSessionResult.message);

            const response = buildRequestResponse(createSessionResult);

            return context.c.json(response, response.code);
        }

        return context.c.json({
            message: "OK",
            jwt: createSessionResult.value.jwt,
        }, 200);
    });

function validateBody(body: Body): ValidationResult {
    if (!body.email) {
        return { valid: false, message: "Missing 'email' prop in body" };
    }

    if (!body.password) {
        return { valid: false, message: "Missing 'password' prop in body" };
    }

    return { valid: true };
}
