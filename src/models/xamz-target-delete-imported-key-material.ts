import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteImportedKeyMaterial = {
  TrentServiceDeleteImportedKeyMaterial: "TrentService.DeleteImportedKeyMaterial",
} as const;
export type XAmzTargetDeleteImportedKeyMaterial =
  | (typeof XAmzTargetDeleteImportedKeyMaterial)[keyof typeof XAmzTargetDeleteImportedKeyMaterial]
  | (string & {});

export const xAmzTargetDeleteImportedKeyMaterialSchema: EnumSchema<XAmzTargetDeleteImportedKeyMaterial> =
  s.enumOf<XAmzTargetDeleteImportedKeyMaterial>(XAmzTargetDeleteImportedKeyMaterial);
