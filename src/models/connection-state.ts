import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the custom key store is connected to its backing key store. For an CloudHSM key
 * store, the ConnectionState indicates whether it is connected to its CloudHSM cluster. For an
 * external key store, the ConnectionState indicates whether it is connected to the external key
 * store proxy that communicates with your external key manager. You can create and use KMS keys in
 * your custom key stores only when its ConnectionState is CONNECTED. The ConnectionState value is
 * DISCONNECTED only if the key store has never been connected or you use the
 * DisconnectCustomKeyStore operation to disconnec
 */
export const ConnectionState = {
  Connected: "CONNECTED",
  Connecting: "CONNECTING",
  Failed: "FAILED",
  Disconnected: "DISCONNECTED",
  Disconnecting: "DISCONNECTING",
} as const;
export type ConnectionState = (typeof ConnectionState)[keyof typeof ConnectionState] | (string & {});

export const connectionStateSchema: EnumSchema<ConnectionState> = s.enumOf<ConnectionState>(ConnectionState);
