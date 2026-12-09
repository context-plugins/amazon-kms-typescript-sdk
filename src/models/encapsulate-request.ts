import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EncapsulateRequest = {
  /**
   * Identifies an asymmetric ML-KEM KMS key. KMS uses the public key in the specified key pair to
   * encapsulate the shared secret. ML-KEM KMS keys have a KeySpec value of ML_KEM_512, ML_KEM_768,
   * or ML_KEM_1024 and a KeyUsage value of ENCAPSULATE_DECAPSULATE. To find the KeySpec and
   * KeyUsage of a KMS key, use the DescribeKey operation. To specify a KMS key, use its key ID, key
   * ARN, alias name, or alias ARN. When using an alias name, prefix it with "alias/". To specify a
   * KMS key in a different Amazon Web Services account, you must use the key ARN or alias ARN. For
   * example: Key ID: 1234abcd-12ab-34cd-5
   */
  keyId: string;
  /**
   * Specifies the key encapsulation algorithm used to generate the shared secret and its
   * encapsulated form. The only valid value is ML_KEM.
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

export const encapsulateRequestSchema: Schema<EncapsulateRequest> = s.object<EncapsulateRequest>(
  {
    keyId: s.string(),
    encapsulationAlgorithm: s.defaulted(s.literal("ML_KEM"), "ML_KEM"),
    grantTokens: s.optional(s.array(s.string())),
    dryRun: s.optional(s.boolean()),
    _keysMap: {
      keyId: "KeyId",
      encapsulationAlgorithm: "EncapsulationAlgorithm",
      grantTokens: "GrantTokens",
      dryRun: "DryRun",
    },
  },
  { additionalProperties: s.json() },
);
