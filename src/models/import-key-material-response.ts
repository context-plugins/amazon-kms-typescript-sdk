import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportKeyMaterialResponse = {
  /** The Amazon Resource Name (key ARN) of the KMS key into which key material was imported. */
  keyId?: string;
  /** Identifies the imported key material. */
  keyMaterialId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importKeyMaterialResponseSchema: Schema<ImportKeyMaterialResponse> =
  s.object<ImportKeyMaterialResponse>(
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
