import type { RegistryConnection } from "./types.js";

export class OCIClient {
    private readonly connection: RegistryConnection

    constructor(connection: RegistryConnection) {
        this.connection = connection;
    }

    get connectionName(): RegistryConnection {
        return this.connection
    }

    async ping(): Promise<{ ok: boolean }> {
        return { ok: true };
    }
}