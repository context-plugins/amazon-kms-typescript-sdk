import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The length of the data key. Use AES_128 to generate a 128-bit symmetric key, or AES_256 to
 * generate a 256-bit symmetric key.
 */
export const KeySpecGenerateDataKeyWithoutPlaintextRequest = {
  Aes256: "AES_256",
  Aes128: "AES_128",
} as const;
export type KeySpecGenerateDataKeyWithoutPlaintextRequest =
  | (typeof KeySpecGenerateDataKeyWithoutPlaintextRequest)[keyof typeof KeySpecGenerateDataKeyWithoutPlaintextRequest]
  | (string & {});

export const keySpecGenerateDataKeyWithoutPlaintextRequestSchema: EnumSchema<KeySpecGenerateDataKeyWithoutPlaintextRequest> =
  s.enumOf<KeySpecGenerateDataKeyWithoutPlaintextRequest>(KeySpecGenerateDataKeyWithoutPlaintextRequest);
