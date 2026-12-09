import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeCustomKeyStores = {
  TrentServiceDescribeCustomKeyStores: "TrentService.DescribeCustomKeyStores",
} as const;
export type XAmzTargetDescribeCustomKeyStores =
  | (typeof XAmzTargetDescribeCustomKeyStores)[keyof typeof XAmzTargetDescribeCustomKeyStores]
  | (string & {});

export const xAmzTargetDescribeCustomKeyStoresSchema: EnumSchema<XAmzTargetDescribeCustomKeyStores> =
  s.enumOf<XAmzTargetDescribeCustomKeyStores>(XAmzTargetDescribeCustomKeyStores);
