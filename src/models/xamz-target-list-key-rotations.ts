import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListKeyRotations = {
  TrentServiceListKeyRotations: "TrentService.ListKeyRotations",
} as const;
export type XAmzTargetListKeyRotations =
  | (typeof XAmzTargetListKeyRotations)[keyof typeof XAmzTargetListKeyRotations]
  | (string & {});

export const xAmzTargetListKeyRotationsSchema: EnumSchema<XAmzTargetListKeyRotations> =
  s.enumOf<XAmzTargetListKeyRotations>(XAmzTargetListKeyRotations);
