import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAliases = {
  TrentServiceListAliases: "TrentService.ListAliases",
} as const;
export type XAmzTargetListAliases =
  | (typeof XAmzTargetListAliases)[keyof typeof XAmzTargetListAliases]
  | (string & {});

export const xAmzTargetListAliasesSchema: EnumSchema<XAmzTargetListAliases> =
  s.enumOf<XAmzTargetListAliases>(XAmzTargetListAliases);
