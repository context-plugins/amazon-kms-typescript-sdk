import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Identifies the key agreement algorithm used to derive the shared secret. */
export const KeyAgreementAlgorithm = {
  Ecdh: "ECDH",
} as const;
export type KeyAgreementAlgorithm =
  | (typeof KeyAgreementAlgorithm)[keyof typeof KeyAgreementAlgorithm]
  | (string & {});

export const keyAgreementAlgorithmSchema: EnumSchema<KeyAgreementAlgorithm> =
  s.enumOf<KeyAgreementAlgorithm>(KeyAgreementAlgorithm);
