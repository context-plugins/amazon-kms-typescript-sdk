import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the key material being imported is previously associated with this KMS key or
 * not. This parameter is optional and only usable with symmetric encryption keys. If no key
 * material has ever been imported into the KMS key, and this parameter is omitted, the parameter
 * defaults to NEW_KEY_MATERIAL. After the first key material is imported, if this parameter is
 * omitted then the parameter defaults to EXISTING_KEY_MATERIAL. For multi-Region keys, you must
 * first import new key material into the primary Region key. You should use the NEW_KEY_MATERIAL
 * import type when importing key materi
 */
export const ImportType = {
  NewKeyMaterial: "NEW_KEY_MATERIAL",
  ExistingKeyMaterial: "EXISTING_KEY_MATERIAL",
} as const;
export type ImportType = (typeof ImportType)[keyof typeof ImportType] | (string & {});

export const importTypeSchema: EnumSchema<ImportType> = s.enumOf<ImportType>(ImportType);
