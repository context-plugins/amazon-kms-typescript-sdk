import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EncapsulationAlgorithmGetPublicKeyResponse = {
  MlKem: "ML_KEM",
} as const;
export type EncapsulationAlgorithmGetPublicKeyResponse =
  | (typeof EncapsulationAlgorithmGetPublicKeyResponse)[keyof typeof EncapsulationAlgorithmGetPublicKeyResponse]
  | (string & {});

export const encapsulationAlgorithmGetPublicKeyResponseSchema: EnumSchema<EncapsulationAlgorithmGetPublicKeyResponse> =
  s.enumOf<EncapsulationAlgorithmGetPublicKeyResponse>(EncapsulationAlgorithmGetPublicKeyResponse);
