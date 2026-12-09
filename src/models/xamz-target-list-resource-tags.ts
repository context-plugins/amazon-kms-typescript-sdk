import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListResourceTags = {
  TrentServiceListResourceTags: "TrentService.ListResourceTags",
} as const;
export type XAmzTargetListResourceTags =
  | (typeof XAmzTargetListResourceTags)[keyof typeof XAmzTargetListResourceTags]
  | (string & {});

export const xAmzTargetListResourceTagsSchema: EnumSchema<XAmzTargetListResourceTags> =
  s.enumOf<XAmzTargetListResourceTags>(XAmzTargetListResourceTags);
