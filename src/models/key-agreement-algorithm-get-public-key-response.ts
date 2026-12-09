import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const KeyAgreementAlgorithmGetPublicKeyResponse = {
  Ecdh: "ECDH",
} as const;
export type KeyAgreementAlgorithmGetPublicKeyResponse =
  | (typeof KeyAgreementAlgorithmGetPublicKeyResponse)[keyof typeof KeyAgreementAlgorithmGetPublicKeyResponse]
  | (string & {});

export const keyAgreementAlgorithmGetPublicKeyResponseSchema: EnumSchema<KeyAgreementAlgorithmGetPublicKeyResponse> =
  s.enumOf<KeyAgreementAlgorithmGetPublicKeyResponse>(KeyAgreementAlgorithmGetPublicKeyResponse);
