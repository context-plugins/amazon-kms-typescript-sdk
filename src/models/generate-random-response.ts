import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GenerateRandomResponse = {
  /**
   * The random byte string. When you use the HTTP API or the Amazon Web Services CLI, the value is
   * Base64-encoded. Otherwise, it is not Base64-encoded. If the response includes the
   * CiphertextForRecipient field, the Plaintext field is null or empty.
   */
  plaintext?: string;
  /**
   * The plaintext random bytes encrypted with the public key from the attestation document. This
   * ciphertext can be decrypted only by using a private key from the attested environment. This
   * field is included in the response only when the Recipient parameter in the request includes a
   * valid attestation document from an Amazon Web Services Nitro enclave or NitroTPM. For
   * information about the interaction between KMS and Amazon Web Services Nitro Enclaves or Amazon
   * Web Services NitroTPM, see Cryptographic attestation support in KMS in the Key Management
   * Service Developer Guide.
   */
  ciphertextForRecipient?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generateRandomResponseSchema: Schema<GenerateRandomResponse> = s.object<GenerateRandomResponse>(
  {
    plaintext: s.optional(s.string()),
    ciphertextForRecipient: s.optional(s.string()),
    _keysMap: {
      plaintext: "Plaintext",
      ciphertextForRecipient: "CiphertextForRecipient",
    },
  },
  { additionalProperties: s.json() },
);
