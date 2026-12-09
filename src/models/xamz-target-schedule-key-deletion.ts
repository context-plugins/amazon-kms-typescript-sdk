import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetScheduleKeyDeletion = {
  TrentServiceScheduleKeyDeletion: "TrentService.ScheduleKeyDeletion",
} as const;
export type XAmzTargetScheduleKeyDeletion =
  | (typeof XAmzTargetScheduleKeyDeletion)[keyof typeof XAmzTargetScheduleKeyDeletion]
  | (string & {});

export const xAmzTargetScheduleKeyDeletionSchema: EnumSchema<XAmzTargetScheduleKeyDeletion> =
  s.enumOf<XAmzTargetScheduleKeyDeletion>(XAmzTargetScheduleKeyDeletion);
