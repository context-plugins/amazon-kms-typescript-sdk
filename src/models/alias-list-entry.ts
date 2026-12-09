import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AliasListEntry = {
  /** String that contains the alias. This value begins with alias/. */
  aliasName?: string;
  /** String that contains the key ARN. */
  aliasArn?: string;
  /** String that contains the key identifier of the KMS key associated with the alias. */
  targetKeyId?: string;
  /**
   * Date and time that the alias was most recently created in the account and Region. Formatted as
   * Unix time.
   */
  creationDate?: Date;
  /**
   * Date and time that the alias was most recently associated with a KMS key in the account and
   * Region. Formatted as Unix time.
   */
  lastUpdatedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aliasListEntrySchema: Schema<AliasListEntry> = s.object<AliasListEntry>(
  {
    aliasName: s.optional(s.string()),
    aliasArn: s.optional(s.string()),
    targetKeyId: s.optional(s.string()),
    creationDate: s.optional(s.dateTime()),
    lastUpdatedDate: s.optional(s.dateTime()),
    _keysMap: {
      aliasName: "AliasName",
      aliasArn: "AliasArn",
      targetKeyId: "TargetKeyId",
      creationDate: "CreationDate",
      lastUpdatedDate: "LastUpdatedDate",
    },
  },
  { additionalProperties: s.json() },
);
