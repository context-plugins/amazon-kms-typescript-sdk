import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListKeys = {
  TrentServiceListKeys: "TrentService.ListKeys",
} as const;
export type XAmzTargetListKeys = (typeof XAmzTargetListKeys)[keyof typeof XAmzTargetListKeys] | (string & {});

export const xAmzTargetListKeysSchema: EnumSchema<XAmzTargetListKeys> =
  s.enumOf<XAmzTargetListKeys>(XAmzTargetListKeys);
