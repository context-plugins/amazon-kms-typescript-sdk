import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use this optional parameter to control which key materials associated with this key are listed in
 * the response. The default value of this parameter is ROTATIONS_ONLY. If you omit this parameter,
 * KMS returns information on the key materials created by automatic or on-demand key rotation. When
 * you specify a value of ALL_KEY_MATERIAL, KMS adds the first key material and any imported key
 * material pending rotation to the response. This parameter can only be used with KMS keys that
 * support automatic or on-demand key rotation.
 */
export const IncludeKeyMaterial = {
  AllKeyMaterial: "ALL_KEY_MATERIAL",
  RotationsOnly: "ROTATIONS_ONLY",
} as const;
export type IncludeKeyMaterial = (typeof IncludeKeyMaterial)[keyof typeof IncludeKeyMaterial] | (string & {});

export const includeKeyMaterialSchema: EnumSchema<IncludeKeyMaterial> =
  s.enumOf<IncludeKeyMaterial>(IncludeKeyMaterial);
