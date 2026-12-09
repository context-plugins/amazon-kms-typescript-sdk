import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recipientInfoSchema, type RecipientInfo } from "./recipient-info.js";

export type DeriveSharedSecretRequest = {
  /**
   * Identifies an asymmetric NIST-standard ECC or SM2 (China Regions only) KMS key. KMS uses the
   * private key in the specified key pair to derive the shared secret. The key usage of the KMS key
   * must be KEY_AGREEMENT. To find the KeyUsage of a KMS key, use the DescribeKey operation. To
   * specify a KMS key, use its key ID, key ARN, alias name, or alias ARN. When using an alias name,
   * prefix it with "alias/". To specify a KMS key in a different Amazon Web Services account, you
   * must use the key ARN or alias ARN. For example: Key ID: 1234abcd-12ab-34cd-56ef-1234567890ab
   * Key ARN: arn:aws:kms:us-east-2:11112
   */
  keyId: string;
  /**
   * Specifies the key agreement algorithm used to derive the shared secret. The only valid value is
   * ECDH.
   *
   * @default "ECDH"
   */
  keyAgreementAlgorithm?: "ECDH";
  /**
   * Specifies the public key in your peer's NIST-standard elliptic curve (ECC) or SM2 (China
   * Regions only) key pair. The public key must be a DER-encoded X.509 public key, also known as
   * SubjectPublicKeyInfo (SPKI), as defined in RFC 5280. GetPublicKey returns the public key of an
   * asymmetric KMS key pair in the required DER-encoded format. If you use Amazon Web Services CLI
   * version 1, you must provide the DER-encoded X.509 public key in a file. Otherwise, the Amazon
   * Web Services CLI Base64-encodes the public key a second time, resulting in a
   * ValidationException. You can specify the public key as bi
   */
  publicKey: string;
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
  recipient?: RecipientInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deriveSharedSecretRequestSchema: Schema<DeriveSharedSecretRequest> =
  s.object<DeriveSharedSecretRequest>(
    {
      keyId: s.string(),
      keyAgreementAlgorithm: s.defaulted(s.literal("ECDH"), "ECDH"),
      publicKey: s.string(),
      grantTokens: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      recipient: s.optional(s.lazy(() => recipientInfoSchema)),
      _keysMap: {
        keyId: "KeyId",
        keyAgreementAlgorithm: "KeyAgreementAlgorithm",
        publicKey: "PublicKey",
        grantTokens: "GrantTokens",
        dryRun: "DryRun",
        recipient: "Recipient",
      },
    },
    { additionalProperties: s.json() },
  );
