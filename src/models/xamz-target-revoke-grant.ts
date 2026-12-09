import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRevokeGrant = {
  TrentServiceRevokeGrant: "TrentService.RevokeGrant",
} as const;
export type XAmzTargetRevokeGrant =
  | (typeof XAmzTargetRevokeGrant)[keyof typeof XAmzTargetRevokeGrant]
  | (string & {});

export const xAmzTargetRevokeGrantSchema: EnumSchema<XAmzTargetRevokeGrant> =
  s.enumOf<XAmzTargetRevokeGrant>(XAmzTargetRevokeGrant);
