import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The key encapsulation algorithm used to recover the shared secret. */
export const EncapsulationAlgorithm = {
  MlKem: "ML_KEM",
} as const;
export type EncapsulationAlgorithm =
  | (typeof EncapsulationAlgorithm)[keyof typeof EncapsulationAlgorithm]
  | (string & {});

export const encapsulationAlgorithmSchema: EnumSchema<EncapsulationAlgorithm> =
  s.enumOf<EncapsulationAlgorithm>(EncapsulationAlgorithm);
