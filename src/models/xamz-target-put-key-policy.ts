import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutKeyPolicy = {
  TrentServicePutKeyPolicy: "TrentService.PutKeyPolicy",
} as const;
export type XAmzTargetPutKeyPolicy =
  | (typeof XAmzTargetPutKeyPolicy)[keyof typeof XAmzTargetPutKeyPolicy]
  | (string & {});

export const xAmzTargetPutKeyPolicySchema: EnumSchema<XAmzTargetPutKeyPolicy> =
  s.enumOf<XAmzTargetPutKeyPolicy>(XAmzTargetPutKeyPolicy);
