import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the length of the data key. Use AES_128 to generate a 128-bit symmetric key, or AES_256
 * to generate a 256-bit symmetric key. You must specify either the KeySpec or the NumberOfBytes
 * parameter (but not both) in every GenerateDataKey request.
 */
export const KeySpec = {
  Aes256: "AES_256",
  Aes128: "AES_128",
} as const;
export type KeySpec = (typeof KeySpec)[keyof typeof KeySpec] | (string & {});

export const keySpecSchema: EnumSchema<KeySpec> = s.enumOf<KeySpec>(KeySpec);
