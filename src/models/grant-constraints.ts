import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GrantConstraints = {
  /**
   * A list of key-value pairs that must be included in the encryption context of the cryptographic
   * operation request. The grant allows the cryptographic operation only when the encryption
   * context in the request includes the key-value pairs specified in this constraint, although it
   * can include additional key-value pairs.
   */
  encryptionContextSubset?: Record<string, string>;
  /**
   * A list of key-value pairs that must match the encryption context in the cryptographic operation
   * request. The grant allows the operation only when the encryption context in the request is the
   * same as the encryption context specified in this constraint.
   */
  encryptionContextEquals?: Record<string, string>;
  /**
   * The Amazon Resource Name (ARN) of an Amazon Web Services resource on behalf of which the
   * request is made. This is effectively the same as having the aws:SourceArn global condition key
   * in the grant. The SourceArn constraint ensures that the principal can use the KMS key only when
   * the request is made on behalf of the specified resource.
   */
  sourceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const grantConstraintsSchema: Schema<GrantConstraints> = s.object<GrantConstraints>(
  {
    encryptionContextSubset: s.optional(s.record(s.string(), s.string())),
    encryptionContextEquals: s.optional(s.record(s.string(), s.string())),
    sourceArn: s.optional(s.string()),
    _keysMap: {
      encryptionContextSubset: "EncryptionContextSubset",
      encryptionContextEquals: "EncryptionContextEquals",
      sourceArn: "SourceArn",
    },
  },
  { additionalProperties: s.json() },
);
