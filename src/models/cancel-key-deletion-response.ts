import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelKeyDeletionResponse = {
  /** The Amazon Resource Name (key ARN) of the KMS key whose deletion is canceled. */
  keyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelKeyDeletionResponseSchema: Schema<CancelKeyDeletionResponse> =
  s.object<CancelKeyDeletionResponse>(
    {
      keyId: s.optional(s.string()),
      _keysMap: {
        keyId: "KeyId",
      },
    },
    { additionalProperties: s.json() },
  );
