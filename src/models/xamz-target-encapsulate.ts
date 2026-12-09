import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetEncapsulate = {
  TrentServiceEncapsulate: "TrentService.Encapsulate",
} as const;
export type XAmzTargetEncapsulate =
  | (typeof XAmzTargetEncapsulate)[keyof typeof XAmzTargetEncapsulate]
  | (string & {});

export const xAmzTargetEncapsulateSchema: EnumSchema<XAmzTargetEncapsulate> =
  s.enumOf<XAmzTargetEncapsulate>(XAmzTargetEncapsulate);
