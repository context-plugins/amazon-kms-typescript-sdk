import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetParametersForImport = {
  TrentServiceGetParametersForImport: "TrentService.GetParametersForImport",
} as const;
export type XAmzTargetGetParametersForImport =
  | (typeof XAmzTargetGetParametersForImport)[keyof typeof XAmzTargetGetParametersForImport]
  | (string & {});

export const xAmzTargetGetParametersForImportSchema: EnumSchema<XAmzTargetGetParametersForImport> =
  s.enumOf<XAmzTargetGetParametersForImport>(XAmzTargetGetParametersForImport);
