import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dryRunModifierSchema, type DryRunModifier } from "./dry-run-modifier.js";
import { encryptionAlgorithmSchema, type EncryptionAlgorithm } from "./encryption-algorithm.js";
import { recipientInfoSchema, type RecipientInfo } from "./recipient-info.js";

export type DecryptRequest = {
  /**
   * Ciphertext to be decrypted. The blob includes metadata. This parameter is required in all cases
   * except when DryRun is true and DryRunModifiers is set to IGNORE_CIPHERTEXT.
   */
  ciphertextBlob?: string;
  /**
   * Specifies the encryption context to use when decrypting the data. An encryption context is
   * valid only for cryptographic operations with a symmetric encryption KMS key. The standard
   * asymmetric encryption algorithms and HMAC algorithms that KMS uses do not support an encryption
   * context. An encryption context is a collection of non-secret key-value pairs that represent
   * additional authenticated data. When you use an encryption context to encrypt data, you must
   * specify the same (an exact case-sensitive match) encryption context to decrypt the data. An
   * encryption context is supported only on operati
   */
  encryptionContext?: Record<string, string>;
  /**
   * A list of grant tokens. Use a grant token when your permission to call this operation comes
   * from a new grant that has not yet achieved eventual consistency. For more information, see
   * Grant token and Using a grant token in the Key Management Service Developer Guide.
   */
  grantTokens?: string[];
  /**
   * Specifies the KMS key that KMS uses to decrypt the ciphertext. Enter a key ID of the KMS key
   * that was used to encrypt the ciphertext. If you identify a different KMS key, the Decrypt
   * operation throws an IncorrectKeyException. This parameter is required only when the ciphertext
   * was encrypted under an asymmetric KMS key or when DryRun is true and DryRunModifiers is set to
   * IGNORE_CIPHERTEXT. If you used a symmetric encryption KMS key, KMS can get the KMS key from
   * metadata that it adds to the symmetric ciphertext blob. However, it is always recommended as a
   * best practice. This practice ensures tha
   */
  keyId?: string;
  /**
   * Specifies the encryption algorithm that will be used to decrypt the ciphertext. Specify the
   * same algorithm that was used to encrypt the data. If you specify a different algorithm, the
   * Decrypt operation fails. This parameter is required only when the ciphertext was encrypted
   * under an asymmetric KMS key. The default value, SYMMETRIC_DEFAULT, represents the only
   * supported algorithm that is valid for symmetric encryption KMS keys.
   */
  encryptionAlgorithm?: EncryptionAlgorithm;
  recipient?: RecipientInfo;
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

export const decryptRequestSchema: Schema<DecryptRequest> = s.object<DecryptRequest>(
  {
    ciphertextBlob: s.optional(s.string()),
    encryptionContext: s.optional(s.record(s.string(), s.string())),
    grantTokens: s.optional(s.array(s.string())),
    keyId: s.optional(s.string()),
    encryptionAlgorithm: s.optional(s.lazy(() => encryptionAlgorithmSchema)),
    recipient: s.optional(s.lazy(() => recipientInfoSchema)),
    dryRun: s.optional(s.boolean()),
    dryRunModifiers: s.optional(s.array(s.lazy(() => dryRunModifierSchema))),
    _keysMap: {
      ciphertextBlob: "CiphertextBlob",
      encryptionContext: "EncryptionContext",
      grantTokens: "GrantTokens",
      keyId: "KeyId",
      encryptionAlgorithm: "EncryptionAlgorithm",
      recipient: "Recipient",
      dryRun: "DryRun",
      dryRunModifiers: "DryRunModifiers",
    },
  },
  { additionalProperties: s.json() },
);
