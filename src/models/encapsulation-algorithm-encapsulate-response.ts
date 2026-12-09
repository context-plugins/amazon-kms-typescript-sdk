import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The key encapsulation algorithm used to generate the shared secret. */
export const EncapsulationAlgorithmEncapsulateResponse = {
  MlKem: "ML_KEM",
} as const;
export type EncapsulationAlgorithmEncapsulateResponse =
  | (typeof EncapsulationAlgorithmEncapsulateResponse)[keyof typeof EncapsulationAlgorithmEncapsulateResponse]
  | (string & {});

export const encapsulationAlgorithmEncapsulateResponseSchema: EnumSchema<EncapsulationAlgorithmEncapsulateResponse> =
  s.enumOf<EncapsulationAlgorithmEncapsulateResponse>(EncapsulationAlgorithmEncapsulateResponse);
