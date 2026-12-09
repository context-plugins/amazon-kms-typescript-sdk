import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRotateKeyOnDemand = {
  TrentServiceRotateKeyOnDemand: "TrentService.RotateKeyOnDemand",
} as const;
export type XAmzTargetRotateKeyOnDemand =
  | (typeof XAmzTargetRotateKeyOnDemand)[keyof typeof XAmzTargetRotateKeyOnDemand]
  | (string & {});

export const xAmzTargetRotateKeyOnDemandSchema: EnumSchema<XAmzTargetRotateKeyOnDemand> =
  s.enumOf<XAmzTargetRotateKeyOnDemand>(XAmzTargetRotateKeyOnDemand);
