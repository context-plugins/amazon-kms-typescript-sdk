import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeKey = {
  TrentServiceDescribeKey: "TrentService.DescribeKey",
} as const;
export type XAmzTargetDescribeKey =
  | (typeof XAmzTargetDescribeKey)[keyof typeof XAmzTargetDescribeKey]
  | (string & {});

export const xAmzTargetDescribeKeySchema: EnumSchema<XAmzTargetDescribeKey> =
  s.enumOf<XAmzTargetDescribeKey>(XAmzTargetDescribeKey);
