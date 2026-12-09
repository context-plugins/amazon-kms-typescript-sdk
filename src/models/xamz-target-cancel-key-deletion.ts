import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCancelKeyDeletion = {
  TrentServiceCancelKeyDeletion: "TrentService.CancelKeyDeletion",
} as const;
export type XAmzTargetCancelKeyDeletion =
  | (typeof XAmzTargetCancelKeyDeletion)[keyof typeof XAmzTargetCancelKeyDeletion]
  | (string & {});

export const xAmzTargetCancelKeyDeletionSchema: EnumSchema<XAmzTargetCancelKeyDeletion> =
  s.enumOf<XAmzTargetCancelKeyDeletion>(XAmzTargetCancelKeyDeletion);
