import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DecapsulateRequest = {
  /**
   * Identifies the asymmetric ML-KEM KMS key whose public key was used to produce the encapsulated
   * shared secret. KMS uses the private key in the specified key pair to decapsulate the shared
   * secret. To specify a KMS key, use its key ID, key ARN, alias name, or alias ARN. When using an
   * alias name, prefix it with "alias/". To specify a KMS key in a different Amazon Web Services
   * account, you must use the key ARN or alias ARN. For example: Key ID:
   * 1234abcd-12ab-34cd-56ef-1234567890ab Key ARN:
   * arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab Alias name:
   * alias/ExampleAlias Ali
   */
  keyId: string;
  /**
   * The encapsulated (ciphertext) form of the shared secret to recover. This is the
   * SharedSecretCiphertextBlob value that the Encapsulate operation returns. When you use the HTTP
   * API or the Amazon Web Services CLI, the value is Base64-encoded. Otherwise, it is not
   * Base64-encoded.
   */
  sharedSecretCiphertextBlob: string;
  /**
   * Specifies the key encapsulation algorithm used to recover the shared secret. The only valid
   * value is ML_KEM.
   *
   * @default "ML_KEM"
   */
  encapsulationAlgorithm?: "ML_KEM";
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

export const decapsulateRequestSchema: Schema<DecapsulateRequest> = s.object<DecapsulateRequest>(
  {
    keyId: s.string(),
    sharedSecretCiphertextBlob: s.string(),
    encapsulationAlgorithm: s.defaulted(s.literal("ML_KEM"), "ML_KEM"),
    grantTokens: s.optional(s.array(s.string())),
    dryRun: s.optional(s.boolean()),
    _keysMap: {
      keyId: "KeyId",
      sharedSecretCiphertextBlob: "SharedSecretCiphertextBlob",
      encapsulationAlgorithm: "EncapsulationAlgorithm",
      grantTokens: "GrantTokens",
      dryRun: "DryRun",
    },
  },
  { additionalProperties: s.json() },
);
