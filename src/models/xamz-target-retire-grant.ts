import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRetireGrant = {
  TrentServiceRetireGrant: "TrentService.RetireGrant",
} as const;
export type XAmzTargetRetireGrant =
  | (typeof XAmzTargetRetireGrant)[keyof typeof XAmzTargetRetireGrant]
  | (string & {});

export const xAmzTargetRetireGrantSchema: EnumSchema<XAmzTargetRetireGrant> =
  s.enumOf<XAmzTargetRetireGrant>(XAmzTargetRetireGrant);
