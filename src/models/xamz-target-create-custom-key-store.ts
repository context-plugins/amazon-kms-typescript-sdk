import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateCustomKeyStore = {
  TrentServiceCreateCustomKeyStore: "TrentService.CreateCustomKeyStore",
} as const;
export type XAmzTargetCreateCustomKeyStore =
  | (typeof XAmzTargetCreateCustomKeyStore)[keyof typeof XAmzTargetCreateCustomKeyStore]
  | (string & {});

export const xAmzTargetCreateCustomKeyStoreSchema: EnumSchema<XAmzTargetCreateCustomKeyStore> =
  s.enumOf<XAmzTargetCreateCustomKeyStore>(XAmzTargetCreateCustomKeyStore);
