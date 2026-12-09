import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageTypeSchema, type MessageType } from "./message-type.js";
import {
  signingAlgorithmSignRequestSchema,
  type SigningAlgorithmSignRequest,
} from "./signing-algorithm-sign-request.js";

export type SignRequestAwsKeyManagementServiceOperationsApi = {
  /**
   * Identifies an asymmetric KMS key. KMS uses the private key in the asymmetric KMS key to sign
   * the message. The KeyUsage type of the KMS key must be SIGN_VERIFY. To find the KeyUsage of a
   * KMS key, use the DescribeKey operation. To specify a KMS key, use its key ID, key ARN, alias
   * name, or alias ARN. When using an alias name, prefix it with "alias/". To specify a KMS key in
   * a different Amazon Web Services account, you must use the key ARN or alias ARN. For example:
   * Key ID: 1234abcd-12ab-34cd-56ef-1234567890ab Key ARN:
   * arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab Ali
   */
  keyId: string;
  /**
   * Specifies the message or message digest to sign. Messages can be 0-4096 bytes. To sign a larger
   * message, provide a message digest. If you provide a message digest, use the DIGEST value of
   * MessageType to prevent the digest from being hashed again while signing.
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
  /**
   * A list of grant tokens. Use a grant token when your permission to call this operation comes
   * from a new grant that has not yet achieved eventual consistency. For more information, see
   * Grant token and Using a grant token in the Key Management Service Developer Guide.
   */
  grantTokens?: string[];
  /**
   * Specifies the signing algorithm to use when signing the message. Choose an algorithm that is
   * compatible with the type and size of the specified asymmetric KMS key. When signing with RSA
   * key pairs, RSASSA-PSS algorithms are preferred. We include RSASSA-PKCS1-v1_5 algorithms for
   * compatibility with existing applications.
   */
  signingAlgorithm: SigningAlgorithmSignRequest;
  /**
   * Checks if your request will succeed. DryRun is an optional parameter. To learn more about how
   * to use this parameter, see Testing your permissions in the Key Management Service Developer
   * Guide.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signRequestAwsKeyManagementServiceOperationsApiSchema: Schema<SignRequestAwsKeyManagementServiceOperationsApi> =
  s.object<SignRequestAwsKeyManagementServiceOperationsApi>(
    {
      keyId: s.string(),
      message: s.string(),
      messageType: s.optional(s.lazy(() => messageTypeSchema)),
      grantTokens: s.optional(s.array(s.string())),
      signingAlgorithm: signingAlgorithmSignRequestSchema,
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        keyId: "KeyId",
        message: "Message",
        messageType: "MessageType",
        grantTokens: "GrantTokens",
        signingAlgorithm: "SigningAlgorithm",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
