import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyAgreementAlgorithmSchema, type KeyAgreementAlgorithm } from "./key-agreement-algorithm.js";
import { keyOriginSchema, type KeyOrigin } from "./key-origin.js";

export type DeriveSharedSecretResponse = {
  /** Identifies the KMS key used to derive the shared secret. */
  keyId?: string;
  /**
   * The raw secret derived from the specified key agreement algorithm, private key in the
   * asymmetric KMS key, and your peer's public key. If the response includes the
   * CiphertextForRecipient field, the SharedSecret field is null or empty.
   */
  sharedSecret?: string;
  /**
   * The plaintext shared secret encrypted with the public key from the attestation document. This
   * ciphertext can be decrypted only by using a private key from the attested environment. This
   * field is included in the response only when the Recipient parameter in the request includes a
   * valid attestation document from an Amazon Web Services Nitro enclave or NitroTPM. For
   * information about the interaction between KMS and Amazon Web Services Nitro Enclaves or Amazon
   * Web Services NitroTPM, see Cryptographic attestation support in KMS in the Key Management
   * Service Developer Guide.
   */
  ciphertextForRecipient?: string;
  /** Identifies the key agreement algorithm used to derive the shared secret. */
  keyAgreementAlgorithm?: KeyAgreementAlgorithm;
  /**
   * The source of the key material for the specified KMS key. When this value is AWS_KMS, KMS
   * created the key material. When this value is EXTERNAL, the key material was imported or the KMS
   * key doesn't have any key material. The only valid values for DeriveSharedSecret are AWS_KMS and
   * EXTERNAL. DeriveSharedSecret does not support KMS keys with a KeyOrigin value of AWS_CLOUDHSM
   * or EXTERNAL_KEY_STORE.
   */
  keyOrigin?: KeyOrigin;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deriveSharedSecretResponseSchema: Schema<DeriveSharedSecretResponse> =
  s.object<DeriveSharedSecretResponse>(
    {
      keyId: s.optional(s.string()),
      sharedSecret: s.optional(s.string()),
      ciphertextForRecipient: s.optional(s.string()),
      keyAgreementAlgorithm: s.optional(s.lazy(() => keyAgreementAlgorithmSchema)),
      keyOrigin: s.optional(s.lazy(() => keyOriginSchema)),
      _keysMap: {
        keyId: "KeyId",
        sharedSecret: "SharedSecret",
        ciphertextForRecipient: "CiphertextForRecipient",
        keyAgreementAlgorithm: "KeyAgreementAlgorithm",
        keyOrigin: "KeyOrigin",
      },
    },
    { additionalProperties: s.json() },
  );
