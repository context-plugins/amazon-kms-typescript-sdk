import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RotateKeyOnDemandResponse = {
  /** Identifies the symmetric encryption KMS key that you initiated on-demand rotation on. */
  keyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rotateKeyOnDemandResponseSchema: Schema<RotateKeyOnDemandResponse> =
  s.object<RotateKeyOnDemandResponse>(
    {
      keyId: s.optional(s.string()),
      _keysMap: {
        keyId: "KeyId",
      },
    },
    { additionalProperties: s.json() },
  );
