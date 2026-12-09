import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteCustomKeyStore = {
  TrentServiceDeleteCustomKeyStore: "TrentService.DeleteCustomKeyStore",
} as const;
export type XAmzTargetDeleteCustomKeyStore =
  | (typeof XAmzTargetDeleteCustomKeyStore)[keyof typeof XAmzTargetDeleteCustomKeyStore]
  | (string & {});

export const xAmzTargetDeleteCustomKeyStoreSchema: EnumSchema<XAmzTargetDeleteCustomKeyStore> =
  s.enumOf<XAmzTargetDeleteCustomKeyStore>(XAmzTargetDeleteCustomKeyStore);
