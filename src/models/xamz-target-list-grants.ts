import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListGrants = {
  TrentServiceListGrants: "TrentService.ListGrants",
} as const;
export type XAmzTargetListGrants =
  | (typeof XAmzTargetListGrants)[keyof typeof XAmzTargetListGrants]
  | (string & {});

export const xAmzTargetListGrantsSchema: EnumSchema<XAmzTargetListGrants> =
  s.enumOf<XAmzTargetListGrants>(XAmzTargetListGrants);
