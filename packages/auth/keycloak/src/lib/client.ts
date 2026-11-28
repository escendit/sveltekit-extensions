// Browser-only entry: the session monitor without the server middleware, so a client
// bundle never pulls in openid-client or the session store (whose `import("bun")` a
// client build can't resolve). Import it as "@escendit/sveltekit-auth-keycloak/client".
import {
    createSessionMonitor,
    parseSessionCheckMessage,
    type SessionMonitorHandle,
    type SessionMonitorOptions,
    type SessionCheckStatus,
} from "$lib/checkSession.js";
import SessionMonitor from "$lib/SessionMonitor.svelte";

export {
    createSessionMonitor,
    parseSessionCheckMessage,
    type SessionMonitorHandle,
    type SessionMonitorOptions,
    type SessionCheckStatus,
    SessionMonitor,
};
