import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The manager of the KMS key. KMS keys in your Amazon Web Services account are either customer
 * managed or Amazon Web Services managed. For more information about the difference, see KMS keys
 * in the Key Management Service Developer Guide.
 */
export const KeyManager = {
  Aws: "AWS",
  Customer: "CUSTOMER",
} as const;
export type KeyManager = (typeof KeyManager)[keyof typeof KeyManager] | (string & {});

export const keyManagerSchema: EnumSchema<KeyManager> = s.enumOf<KeyManager>(KeyManager);
