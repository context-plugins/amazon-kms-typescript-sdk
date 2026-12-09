import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetReplicateKey = {
  TrentServiceReplicateKey: "TrentService.ReplicateKey",
} as const;
export type XAmzTargetReplicateKey =
  | (typeof XAmzTargetReplicateKey)[keyof typeof XAmzTargetReplicateKey]
  | (string & {});

export const xAmzTargetReplicateKeySchema: EnumSchema<XAmzTargetReplicateKey> =
  s.enumOf<XAmzTargetReplicateKey>(XAmzTargetReplicateKey);
