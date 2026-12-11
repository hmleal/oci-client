// Public API entry point of oci-client.
//
// Re-export the library surface here as modules are added, e.g.:
//   export { parseOciUri } from "./uri.js";
// (note the ".js" extension: ESM + NodeNext requires the compiled name)

export { OCIClient } from "./oci-client.js";
export type { RegistryConnection } from "./types.js";
