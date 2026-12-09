import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expirationModelSchema, type ExpirationModel } from "./expiration-model.js";
import { importStateSchema, type ImportState } from "./import-state.js";
import { keyMaterialStateSchema, type KeyMaterialState } from "./key-material-state.js";
import { rotationTypeSchema, type RotationType } from "./rotation-type.js";

export type RotationsListEntry = {
  /** Unique identifier of the key. */
  keyId?: string;
  /** Unique identifier of the key material. */
  keyMaterialId?: string;
  /**
   * User-specified description of the key material. This field is only present for symmetric
   * encryption KMS keys with EXTERNAL origin.
   */
  keyMaterialDescription?: string;
  /**
   * Indicates if the key material is currently imported into KMS. It has two possible values:
   * IMPORTED or PENDING_IMPORT. This field is only present for symmetric encryption KMS keys with
   * EXTERNAL origin.
   */
  importState?: ImportState;
  /**
   * There are four possible values for this field: CURRENT, NON_CURRENT,
   * PENDING_MULTI_REGION_IMPORT_AND_ROTATION and PENDING_ROTATION. KMS uses CURRENT key material
   * for both encryption and decryption and NON_CURRENT key material only for decryption.
   * PENDING_ROTATION identifies key material that has been imported for on-demand key rotation but
   * the rotation hasn't completed. The key material state PENDING_MULTI_REGION_IMPORT_AND_ROTATION
   * is unique to multi-region, symmetric encryption keys with imported key material. It indicates
   * key material that has been imported into the primary Region key but n
   */
  keyMaterialState?: KeyMaterialState;
  /**
   * Indicates if the key material is configured to automatically expire. There are two possible
   * values for this field: KEY_MATERIAL_EXPIRES and KEY_MATERIAL_DOES_NOT_EXPIRE. For any key
   * material that expires, the expiration date and time is indicated in ValidTo. This field is only
   * present for symmetric encryption KMS keys with EXTERNAL origin.
   */
  expirationModel?: ExpirationModel;
  /**
   * Date and time at which the key material expires. This field is only present for symmetric
   * encryption KMS keys with EXTERNAL origin in rotation list entries with an ExpirationModel value
   * of KEY_MATERIAL_EXPIRES.
   */
  validTo?: Date;
  /**
   * Date and time that the key material rotation completed. Formatted as Unix time. This field is
   * not present for the first key material or an imported key material in PENDING_ROTATION state.
   */
  rotationDate?: Date;
  /**
   * Identifies whether the key material rotation was a scheduled automatic rotation or an on-demand
   * rotation. This field is not present for the first key material or an imported key material in
   * PENDING_ROTATION state.
   */
  rotationType?: RotationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rotationsListEntrySchema: Schema<RotationsListEntry> = s.object<RotationsListEntry>(
  {
    keyId: s.optional(s.string()),
    keyMaterialId: s.optional(s.string()),
    keyMaterialDescription: s.optional(s.string()),
    importState: s.optional(s.lazy(() => importStateSchema)),
    keyMaterialState: s.optional(s.lazy(() => keyMaterialStateSchema)),
    expirationModel: s.optional(s.lazy(() => expirationModelSchema)),
    validTo: s.optional(s.dateTime()),
    rotationDate: s.optional(s.dateTime()),
    rotationType: s.optional(s.lazy(() => rotationTypeSchema)),
    _keysMap: {
      keyId: "KeyId",
      keyMaterialId: "KeyMaterialId",
      keyMaterialDescription: "KeyMaterialDescription",
      importState: "ImportState",
      keyMaterialState: "KeyMaterialState",
      expirationModel: "ExpirationModel",
      validTo: "ValidTo",
      rotationDate: "RotationDate",
      rotationType: "RotationType",
    },
  },
  { additionalProperties: s.json() },
);
