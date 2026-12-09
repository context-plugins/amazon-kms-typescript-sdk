import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListKeyPolicies = {
  TrentServiceListKeyPolicies: "TrentService.ListKeyPolicies",
} as const;
export type XAmzTargetListKeyPolicies =
  | (typeof XAmzTargetListKeyPolicies)[keyof typeof XAmzTargetListKeyPolicies]
  | (string & {});

export const xAmzTargetListKeyPoliciesSchema: EnumSchema<XAmzTargetListKeyPolicies> =
  s.enumOf<XAmzTargetListKeyPolicies>(XAmzTargetListKeyPolicies);
