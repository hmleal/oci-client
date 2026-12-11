# oci-client

A simple OCI client written in Node.js.

> **TODO** — expand this README: installation, usage, and an explicit
> description of what "OCI" means here (npm search matches on the
> description and keywords).

## Requirements

Node.js 22+ (developed against Node 26, see `mise.toml`).

## Development

- `npm run build` — compile `src/` to `dist/` (test files excluded — see `tsconfig.build.json`)
- `npm run typecheck` — type-check everything, tests included, without emitting
- `npm test` — run the test suite with the built-in Node test runner
  (`node:test` via `tsx`, which is a dev-only dependency needed to resolve
  `.js` specifiers in unbuilt TypeScript sources)

The published entry point is `src/index.ts` — re-export the public API from
there as modules are added.
