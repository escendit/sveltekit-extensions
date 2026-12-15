import type {InternalOidcConfig, InternalMiddlewareHandle} from "#lib/types.js";
import {InMemorySessionStore, DefaultSessionHasher, DefaultSessionGenerator} from "@escendit/sveltekit-session";

/**
 * Static defaults. The discovered `oidcConfiguration` and `remoteJWKSet` promises are
 * resolved per middleware instance in OidcMiddleware, so they have no default.
 */
const Defaults: Omit<InternalOidcConfig, "oidcConfiguration" | "remoteJWKSet"> = {
    cookie: {
        name: "session.id",
        secure: true,
    },
    expireIn: 86400,
    size: 128,
    sessionStore: new InMemorySessionStore(),
    sessionHasher: new DefaultSessionHasher(),
    sessionGenerator: new DefaultSessionGenerator(),
    issuer: "https://invalid.keycloak.org/realms/master",
    challenge: {
        signin: false,
    },
    signin: {
        page: "/account/signin",
        endpoint: "/.oidc/signin",
        callback: "/.oidc/signin/callback",
    },
    signout: {
        page: "/account/signout",
        endpoint: "/.oidc/signout",
        callback: "/.oidc/signout/callback",
    },
    session: {
        endpoint: "/.oidc/session",
    },
    backchannelLogout: {
        endpoint: "/.oidc/backchannel-logout",
    },
    clientId: "invalid-client",
    clientSecret: "invalid-secret",
    allowInsecureRequests: false,
};

export {
    type InternalOidcConfig,
    type InternalMiddlewareHandle,
    Defaults,
}