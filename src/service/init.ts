import { addRequest, ExtendedContextVariables } from "./request/request.definition.ts";
import { createServer } from "@juannpz/deno-service-tools";
import { initManager } from "./manager/init.ts";
import { SERVICE_CONFIG } from "./service.config.ts";

const server = createServer<ExtendedContextVariables>({
    port: parseInt(SERVICE_CONFIG.networkConfig.PORT),
});

export async function init() {
    await initManager(SERVICE_CONFIG);

    addRequest(server, SERVICE_CONFIG);

    server.start();
}
