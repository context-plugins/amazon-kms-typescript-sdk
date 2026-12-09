import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetImportKeyMaterial = {
  TrentServiceImportKeyMaterial: "TrentService.ImportKeyMaterial",
} as const;
export type XAmzTargetImportKeyMaterial =
  | (typeof XAmzTargetImportKeyMaterial)[keyof typeof XAmzTargetImportKeyMaterial]
  | (string & {});

export const xAmzTargetImportKeyMaterialSchema: EnumSchema<XAmzTargetImportKeyMaterial> =
  s.enumOf<XAmzTargetImportKeyMaterial>(XAmzTargetImportKeyMaterial);
