import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateKeyDescription = {
  TrentServiceUpdateKeyDescription: "TrentService.UpdateKeyDescription",
} as const;
export type XAmzTargetUpdateKeyDescription =
  | (typeof XAmzTargetUpdateKeyDescription)[keyof typeof XAmzTargetUpdateKeyDescription]
  | (string & {});

export const xAmzTargetUpdateKeyDescriptionSchema: EnumSchema<XAmzTargetUpdateKeyDescription> =
  s.enumOf<XAmzTargetUpdateKeyDescription>(XAmzTargetUpdateKeyDescription);
