import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateCustomKeyStore = {
  TrentServiceUpdateCustomKeyStore: "TrentService.UpdateCustomKeyStore",
} as const;
export type XAmzTargetUpdateCustomKeyStore =
  | (typeof XAmzTargetUpdateCustomKeyStore)[keyof typeof XAmzTargetUpdateCustomKeyStore]
  | (string & {});

export const xAmzTargetUpdateCustomKeyStoreSchema: EnumSchema<XAmzTargetUpdateCustomKeyStore> =
  s.enumOf<XAmzTargetUpdateCustomKeyStore>(XAmzTargetUpdateCustomKeyStore);
