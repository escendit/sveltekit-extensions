import { describe, expect, it, vi } from "vitest";
import packageJson from "../../package.json" with { type: "json" };

// The browser entry must not reach anything server-only: the session package (whose Redis
// store does `import("bun")`, which a client bundle can't resolve), openid-client or the
// middleware. If any of them were imported, these mocks would make the import throw.
vi.mock("@escendit/sveltekit-session", () => {
    throw new Error("the client entry imported @escendit/sveltekit-session");
});
vi.mock("openid-client", () => {
    throw new Error("the client entry imported openid-client");
});
vi.mock("$lib/middleware.js", () => {
    throw new Error("the client entry imported the middleware");
});

describe("client entry", () => {
    it("exports the session monitor without loading server-only modules", async () => {
        const client = await import("$lib/client.js");

        // A Svelte 5 component compiles to a function.
        expect(client.SessionMonitor).toBeTypeOf("function");
        expect(client.createSessionMonitor).toBeTypeOf("function");
        expect(client.parseSessionCheckMessage).toBeTypeOf("function");
    });

    it("is published as the ./client export", () => {
        expect(packageJson.exports).toHaveProperty("./client", {
            types: "./dist/client.d.ts",
            svelte: "./dist/client.js",
        });
    });

    it("publishes the framework-agnostic monitor as ./session-check, without Svelte", () => {
        expect(packageJson.exports).toHaveProperty("./session-check", {
            types: "./dist/checkSession.d.ts",
            default: "./dist/checkSession.js",
        });
    });
});
