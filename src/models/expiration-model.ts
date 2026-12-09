import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates if the key material is configured to automatically expire. There are two possible
 * values for this field: KEY_MATERIAL_EXPIRES and KEY_MATERIAL_DOES_NOT_EXPIRE. For any key
 * material that expires, the expiration date and time is indicated in ValidTo. This field is only
 * present for symmetric encryption KMS keys with EXTERNAL origin.
 */
export const ExpirationModel = {
  KeyMaterialExpires: "KEY_MATERIAL_EXPIRES",
  KeyMaterialDoesNotExpire: "KEY_MATERIAL_DOES_NOT_EXPIRE",
} as const;
export type ExpirationModel = (typeof ExpirationModel)[keyof typeof ExpirationModel] | (string & {});

export const expirationModelSchema: EnumSchema<ExpirationModel> = s.enumOf<ExpirationModel>(ExpirationModel);
