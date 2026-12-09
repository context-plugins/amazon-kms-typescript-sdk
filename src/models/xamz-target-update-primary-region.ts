import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdatePrimaryRegion = {
  TrentServiceUpdatePrimaryRegion: "TrentService.UpdatePrimaryRegion",
} as const;
export type XAmzTargetUpdatePrimaryRegion =
  | (typeof XAmzTargetUpdatePrimaryRegion)[keyof typeof XAmzTargetUpdatePrimaryRegion]
  | (string & {});

export const xAmzTargetUpdatePrimaryRegionSchema: EnumSchema<XAmzTargetUpdatePrimaryRegion> =
  s.enumOf<XAmzTargetUpdatePrimaryRegion>(XAmzTargetUpdatePrimaryRegion);
