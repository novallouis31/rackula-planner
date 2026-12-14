/**
 * Workers-only stub for `@hono/bun` (#2626).
 *
 * `src/security/rate-limit-middleware.ts` imports `getConnInfo` from `@hono/bun`
 * to resolve the socket peer address on the self-host Bun path. The Bun adapter
 * reaches for the Bun server object at module scope, which throws
 * `ReferenceError: Bun is not defined` at module eval on workerd. Aliasing
 * `@hono/bun` to this stub for the Worker bundle (wrangler.jsonc `alias`) swaps in
 * the Cloudflare Workers connInfo resolver, which reads the real client IP from
 * the `cf-connecting-ip` header. The Bun path keeps the real `@hono/bun`.
 *
 * Since hono 5, the runtime adapters live in separate packages
 * (`@hono/bun`, `@hono/cloudflare-workers`) instead of `hono/bun` and
 * `hono/cloudflare-workers`.
 */
export { getConnInfo } from "@hono/cloudflare-workers";
