import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteAliasRequest = {
  /**
   * The alias to be deleted. The alias name must begin with alias/ followed by the alias name, such
   * as alias/ExampleAlias.
   */
  aliasName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAliasRequestSchema: Schema<DeleteAliasRequest> = s.object<DeleteAliasRequest>(
  {
    aliasName: s.string(),
    _keysMap: {
      aliasName: "AliasName",
    },
  },
  { additionalProperties: s.json() },
);
