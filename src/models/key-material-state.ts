import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * There are four possible values for this field: CURRENT, NON_CURRENT,
 * PENDING_MULTI_REGION_IMPORT_AND_ROTATION and PENDING_ROTATION. KMS uses CURRENT key material for
 * both encryption and decryption and NON_CURRENT key material only for decryption. PENDING_ROTATION
 * identifies key material that has been imported for on-demand key rotation but the rotation hasn't
 * completed. The key material state PENDING_MULTI_REGION_IMPORT_AND_ROTATION is unique to
 * multi-region, symmetric encryption keys with imported key material. It indicates key material
 * that has been imported into the primary Region key but n
 */
export const KeyMaterialState = {
  NonCurrent: "NON_CURRENT",
  Current: "CURRENT",
  PendingRotation: "PENDING_ROTATION",
  PendingMultiRegionImportAndRotation: "PENDING_MULTI_REGION_IMPORT_AND_ROTATION",
} as const;
export type KeyMaterialState = (typeof KeyMaterialState)[keyof typeof KeyMaterialState] | (string & {});

export const keyMaterialStateSchema: EnumSchema<KeyMaterialState> =
  s.enumOf<KeyMaterialState>(KeyMaterialState);
