import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageTypeSchema, type MessageType } from "./message-type.js";
import {
  signingAlgorithmVerifyRequestSchema,
  type SigningAlgorithmVerifyRequest,
} from "./signing-algorithm-verify-request.js";

export type VerifyRequest = {
  /**
   * Identifies the asymmetric KMS key that will be used to verify the signature. This must be the
   * same KMS key that was used to generate the signature. If you specify a different KMS key, the
   * signature verification fails. To specify a KMS key, use its key ID, key ARN, alias name, or
   * alias ARN. When using an alias name, prefix it with "alias/". To specify a KMS key in a
   * different Amazon Web Services account, you must use the key ARN or alias ARN. For example: Key
   * ID: 1234abcd-12ab-34cd-56ef-1234567890ab Key ARN:
   * arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab Alias name:
   */
  keyId: string;
  /**
   * Specifies the message that was signed. You can submit a raw message of up to 4096 bytes, or a
   * hash digest of the message. If you submit a digest, use the MessageType parameter with a value
   * of DIGEST. If the message specified here is different from the message that was signed, the
   * signature verification fails. A message and its hash digest are considered to be the same
   * message.
   */
  message: string;
  /**
   * Tells KMS whether the value of the Message parameter should be hashed as part of the signing
   * algorithm. Use RAW for unhashed messages; use DIGEST for message digests, which are already
   * hashed; use EXTERNAL_MU for 64-byte representative μ used in ML-DSA signing as defined in NIST
   * FIPS 204 Section 6.2. When the value of MessageType is RAW, KMS uses the standard signing
   * algorithm, which begins with a hash function. When the value is DIGEST, KMS skips the hashing
   * step in the signing algorithm. When the value is EXTERNAL_MU KMS skips the concatenated hashing
   * of the public key hash and the message d
   */
  messageType?: MessageType;
  /** The signature that the Sign operation generated. */
  signature: string;
  /**
   * The signing algorithm that was used to sign the message. If you submit a different algorithm,
   * the signature verification fails.
   */
  signingAlgorithm: SigningAlgorithmVerifyRequest;
  /**
   * A list of grant tokens. Use a grant token when your permission to call this operation comes
   * from a new grant that has not yet achieved eventual consistency. For more information, see
   * Grant token and Using a grant token in the Key Management Service Developer Guide.
   */
  grantTokens?: string[];
  /**
   * Checks if your request will succeed. DryRun is an optional parameter. To learn more about how
   * to use this parameter, see Testing your permissions in the Key Management Service Developer
   * Guide.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifyRequestSchema: Schema<VerifyRequest> = s.object<VerifyRequest>(
  {
    keyId: s.string(),
    message: s.string(),
    messageType: s.optional(s.lazy(() => messageTypeSchema)),
    signature: s.string(),
    signingAlgorithm: signingAlgorithmVerifyRequestSchema,
    grantTokens: s.optional(s.array(s.string())),
    dryRun: s.optional(s.boolean()),
    _keysMap: {
      keyId: "KeyId",
      message: "Message",
      messageType: "MessageType",
      signature: "Signature",
      signingAlgorithm: "SigningAlgorithm",
      grantTokens: "GrantTokens",
      dryRun: "DryRun",
    },
  },
  { additionalProperties: s.json() },
);
