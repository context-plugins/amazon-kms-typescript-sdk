import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  encryptionAlgorithmDecryptResponseSchema,
  type EncryptionAlgorithmDecryptResponse,
} from "./encryption-algorithm-decrypt-response.js";

export type DecryptResponse = {
  /** The Amazon Resource Name (key ARN) of the KMS key that was used to decrypt the ciphertext. */
  keyId?: string;
  /**
   * Decrypted plaintext data. When you use the HTTP API or the Amazon Web Services CLI, the value
   * is Base64-encoded. Otherwise, it is not Base64-encoded. If the response includes the
   * CiphertextForRecipient field, the Plaintext field is null or empty.
   */
  plaintext?: string;
  /** The encryption algorithm that was used to decrypt the ciphertext. */
  encryptionAlgorithm?: EncryptionAlgorithmDecryptResponse;
  /**
   * The plaintext data encrypted with the public key from the attestation document. This ciphertext
   * can be decrypted only by using a private key from the attested environment. This field is
   * included in the response only when the Recipient parameter in the request includes a valid
   * attestation document from an Amazon Web Services Nitro enclave or NitroTPM. For information
   * about the interaction between KMS and Amazon Web Services Nitro Enclaves or Amazon Web Services
   * NitroTPM, see Cryptographic attestation support in KMS in the Key Management Service Developer
   * Guide.
   */
  ciphertextForRecipient?: string;
  /**
   * The identifier of the key material used to decrypt the ciphertext. This field is present only
   * when the operation uses a symmetric encryption KMS key. This field is omitted if the request
   * includes the Recipient parameter.
   */
  keyMaterialId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const decryptResponseSchema: Schema<DecryptResponse> = s.object<DecryptResponse>(
  {
    keyId: s.optional(s.string()),
    plaintext: s.optional(s.string()),
    encryptionAlgorithm: s.optional(s.lazy(() => encryptionAlgorithmDecryptResponseSchema)),
    ciphertextForRecipient: s.optional(s.string()),
    keyMaterialId: s.optional(s.string()),
    _keysMap: {
      keyId: "KeyId",
      plaintext: "Plaintext",
      encryptionAlgorithm: "EncryptionAlgorithm",
      ciphertextForRecipient: "CiphertextForRecipient",
      keyMaterialId: "KeyMaterialId",
    },
  },
  { additionalProperties: s.json() },
);
