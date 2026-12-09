import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EncapsulationAlgorithmAwsKeyManagementServiceKeysApi = {
  MlKem: "ML_KEM",
} as const;
export type EncapsulationAlgorithmAwsKeyManagementServiceKeysApi =
  | (typeof EncapsulationAlgorithmAwsKeyManagementServiceKeysApi)[keyof typeof EncapsulationAlgorithmAwsKeyManagementServiceKeysApi]
  | (string & {});

export const encapsulationAlgorithmAwsKeyManagementServiceKeysApiSchema: EnumSchema<EncapsulationAlgorithmAwsKeyManagementServiceKeysApi> =
  s.enumOf<EncapsulationAlgorithmAwsKeyManagementServiceKeysApi>(
    EncapsulationAlgorithmAwsKeyManagementServiceKeysApi,
  );
