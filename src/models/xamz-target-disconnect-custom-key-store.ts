import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisconnectCustomKeyStore = {
  TrentServiceDisconnectCustomKeyStore: "TrentService.DisconnectCustomKeyStore",
} as const;
export type XAmzTargetDisconnectCustomKeyStore =
  | (typeof XAmzTargetDisconnectCustomKeyStore)[keyof typeof XAmzTargetDisconnectCustomKeyStore]
  | (string & {});

export const xAmzTargetDisconnectCustomKeyStoreSchema: EnumSchema<XAmzTargetDisconnectCustomKeyStore> =
  s.enumOf<XAmzTargetDisconnectCustomKeyStore>(XAmzTargetDisconnectCustomKeyStore);
