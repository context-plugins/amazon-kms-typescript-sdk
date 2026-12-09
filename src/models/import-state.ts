import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates if the key material is currently imported into KMS. It has two possible values:
 * IMPORTED or PENDING_IMPORT. This field is only present for symmetric encryption KMS keys with
 * EXTERNAL origin.
 */
export const ImportState = {
  Imported: "IMPORTED",
  PendingImport: "PENDING_IMPORT",
} as const;
export type ImportState = (typeof ImportState)[keyof typeof ImportState] | (string & {});

export const importStateSchema: EnumSchema<ImportState> = s.enumOf<ImportState>(ImportState);
