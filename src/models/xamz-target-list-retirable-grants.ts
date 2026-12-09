import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListRetirableGrants = {
  TrentServiceListRetirableGrants: "TrentService.ListRetirableGrants",
} as const;
export type XAmzTargetListRetirableGrants =
  | (typeof XAmzTargetListRetirableGrants)[keyof typeof XAmzTargetListRetirableGrants]
  | (string & {});

export const xAmzTargetListRetirableGrantsSchema: EnumSchema<XAmzTargetListRetirableGrants> =
  s.enumOf<XAmzTargetListRetirableGrants>(XAmzTargetListRetirableGrants);
