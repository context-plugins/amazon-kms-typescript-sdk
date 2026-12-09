import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationEncryptionAlgorithmSchema,
  type DestinationEncryptionAlgorithm,
} from "./destination-encryption-algorithm.js";
import { dryRunModifierSchema, type DryRunModifier } from "./dry-run-modifier.js";
import {
  sourceEncryptionAlgorithmSchema,
  type SourceEncryptionAlgorithm,
} from "./source-encryption-algorithm.js";

export type ReEncryptRequest = {
  /**
   * Ciphertext of the data to reencrypt. This parameter is required in all cases except when DryRun
   * is true and DryRunModifiers is set to IGNORE_CIPHERTEXT.
   */
  ciphertextBlob?: string;
  /**
   * Specifies the encryption context to use to decrypt the ciphertext. Enter the same encryption
   * context that was used to encrypt the ciphertext. An encryption context is a collection of
   * non-secret key-value pairs that represent additional authenticated data. When you use an
   * encryption context to encrypt data, you must specify the same (an exact case-sensitive match)
   * encryption context to decrypt the data. An encryption context is supported only on operations
   * with symmetric encryption KMS keys. On operations with symmetric encryption KMS keys, an
   * encryption context is optional, but it is strongly
   */
  sourceEncryptionContext?: Record<string, string>;
  /**
   * Specifies the KMS key that KMS will use to decrypt the ciphertext before it is re-encrypted.
   * Enter a key ID of the KMS key that was used to encrypt the ciphertext. If you identify a
   * different KMS key, the ReEncrypt operation throws an IncorrectKeyException. This parameter is
   * required only when the ciphertext was encrypted under an asymmetric KMS key or when DryRun is
   * true and DryRunModifiers is set to IGNORE_CIPHERTEXT. If you used a symmetric encryption KMS
   * key, KMS can get the KMS key from metadata that it adds to the symmetric ciphertext blob.
   * However, it is always recommended as a best pra
   */
  sourceKeyId?: string;
  /**
   * A unique identifier for the KMS key that is used to reencrypt the data. Specify a symmetric
   * encryption KMS key or an asymmetric KMS key with a KeyUsage value of ENCRYPT_DECRYPT. To find
   * the KeyUsage value of a KMS key, use the DescribeKey operation. To specify a KMS key, use its
   * key ID, key ARN, alias name, or alias ARN. When using an alias name, prefix it with "alias/".
   * To specify a KMS key in a different Amazon Web Services account, you must use the key ARN or
   * alias ARN. For example: Key ID: 1234abcd-12ab-34cd-56ef-1234567890ab Key ARN:
   * arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34
   */
  destinationKeyId: string;
  /**
   * Specifies that encryption context to use when the reencrypting the data. Do not include
   * confidential or sensitive information in this field. This field may be displayed in plaintext
   * in CloudTrail logs and other output. A destination encryption context is valid only when the
   * destination KMS key is a symmetric encryption KMS key. The standard ciphertext format for
   * asymmetric KMS keys does not include fields for metadata. An encryption context is a collection
   * of non-secret key-value pairs that represent additional authenticated data. When you use an
   * encryption context to encrypt data, you must sp
   */
  destinationEncryptionContext?: Record<string, string>;
  /**
   * Specifies the encryption algorithm that KMS will use to decrypt the ciphertext before it is
   * reencrypted. The default value, SYMMETRIC_DEFAULT, represents the algorithm used for symmetric
   * encryption KMS keys. Specify the same algorithm that was used to encrypt the ciphertext. If you
   * specify a different algorithm, the decrypt attempt fails. This parameter is required only when
   * the ciphertext was encrypted under an asymmetric KMS key.
   */
  sourceEncryptionAlgorithm?: SourceEncryptionAlgorithm;
  /**
   * Specifies the encryption algorithm that KMS will use to reecrypt the data after it has
   * decrypted it. The default value, SYMMETRIC_DEFAULT, represents the encryption algorithm used
   * for symmetric encryption KMS keys. This parameter is required only when the destination KMS key
   * is an asymmetric KMS key.
   */
  destinationEncryptionAlgorithm?: DestinationEncryptionAlgorithm;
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
  /**
   * Specifies the modifiers to apply to the dry run operation. DryRunModifiers is an optional
   * parameter that only applies when DryRun is set to true. When set to IGNORE_CIPHERTEXT, KMS
   * performs only authorization validation without ciphertext validation. This allows you to test
   * permissions without requiring a valid ciphertext blob. To learn more about how to use this
   * parameter, see Testing your permissions in the Key Management Service Developer Guide.
   */
  dryRunModifiers?: DryRunModifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reEncryptRequestSchema: Schema<ReEncryptRequest> = s.object<ReEncryptRequest>(
  {
    ciphertextBlob: s.optional(s.string()),
    sourceEncryptionContext: s.optional(s.record(s.string(), s.string())),
    sourceKeyId: s.optional(s.string()),
    destinationKeyId: s.string(),
    destinationEncryptionContext: s.optional(s.record(s.string(), s.string())),
    sourceEncryptionAlgorithm: s.optional(s.lazy(() => sourceEncryptionAlgorithmSchema)),
    destinationEncryptionAlgorithm: s.optional(s.lazy(() => destinationEncryptionAlgorithmSchema)),
    grantTokens: s.optional(s.array(s.string())),
    dryRun: s.optional(s.boolean()),
    dryRunModifiers: s.optional(s.array(s.lazy(() => dryRunModifierSchema))),
    _keysMap: {
      ciphertextBlob: "CiphertextBlob",
      sourceEncryptionContext: "SourceEncryptionContext",
      sourceKeyId: "SourceKeyId",
      destinationKeyId: "DestinationKeyId",
      destinationEncryptionContext: "DestinationEncryptionContext",
      sourceEncryptionAlgorithm: "SourceEncryptionAlgorithm",
      destinationEncryptionAlgorithm: "DestinationEncryptionAlgorithm",
      grantTokens: "GrantTokens",
      dryRun: "DryRun",
      dryRunModifiers: "DryRunModifiers",
    },
  },
  { additionalProperties: s.json() },
);
