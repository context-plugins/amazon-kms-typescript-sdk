import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the KMS key. For more information about how key state affects the use of a
 * KMS key, see Key states of KMS keys in the Key Management Service Developer Guide.
 */
export const KeyState = {
  Creating: "Creating",
  Enabled: "Enabled",
  Disabled: "Disabled",
  PendingDeletion: "PendingDeletion",
  PendingImport: "PendingImport",
  PendingReplicaDeletion: "PendingReplicaDeletion",
  Unavailable: "Unavailable",
  Updating: "Updating",
} as const;
export type KeyState = (typeof KeyState)[keyof typeof KeyState] | (string & {});

export const keyStateSchema: EnumSchema<KeyState> = s.enumOf<KeyState>(KeyState);
