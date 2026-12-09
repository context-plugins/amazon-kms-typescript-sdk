import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteImportedKeyMaterialResponse = {
  /** The Amazon Resource Name (key ARN) of the KMS key from which the key material was deleted. */
  keyId?: string;
  /** Identifies the deleted key material. */
  keyMaterialId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteImportedKeyMaterialResponseSchema: Schema<DeleteImportedKeyMaterialResponse> =
  s.object<DeleteImportedKeyMaterialResponse>(
    {
      keyId: s.optional(s.string()),
      keyMaterialId: s.optional(s.string()),
      _keysMap: {
        keyId: "KeyId",
        keyMaterialId: "KeyMaterialId",
      },
    },
    { additionalProperties: s.json() },
  );
