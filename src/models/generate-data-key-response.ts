import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GenerateDataKeyResponse = {
  /**
   * The encrypted copy of the data key. When you use the HTTP API or the Amazon Web Services CLI,
   * the value is Base64-encoded. Otherwise, it is not Base64-encoded.
   */
  ciphertextBlob?: string;
  /**
   * The plaintext data key. When you use the HTTP API or the Amazon Web Services CLI, the value is
   * Base64-encoded. Otherwise, it is not Base64-encoded. Use this data key to encrypt your data
   * outside of KMS. Then, remove it from memory as soon as possible. If the response includes the
   * CiphertextForRecipient field, the Plaintext field is null or empty.
   */
  plaintext?: string;
  /** The Amazon Resource Name (key ARN) of the KMS key that encrypted the data key. */
  keyId?: string;
  /**
   * The plaintext data key encrypted with the public key from the attestation document. This
   * ciphertext can be decrypted only by using a private key from the attested environment. This
   * field is included in the response only when the Recipient parameter in the request includes a
   * valid attestation document from an Amazon Web Services Nitro enclave or NitroTPM. For
   * information about the interaction between KMS and Amazon Web Services Nitro Enclaves or Amazon
   * Web Services NitroTPM, see Cryptographic attestation support in KMS in the Key Management
   * Service Developer Guide.
   */
  ciphertextForRecipient?: string;
  /**
   * The identifier of the key material used to encrypt the data key. This field is omitted if the
   * request includes the Recipient parameter.
   */
  keyMaterialId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generateDataKeyResponseSchema: Schema<GenerateDataKeyResponse> =
  s.object<GenerateDataKeyResponse>(
    {
      ciphertextBlob: s.optional(s.string()),
      plaintext: s.optional(s.string()),
      keyId: s.optional(s.string()),
      ciphertextForRecipient: s.optional(s.string()),
      keyMaterialId: s.optional(s.string()),
      _keysMap: {
        ciphertextBlob: "CiphertextBlob",
        plaintext: "Plaintext",
        keyId: "KeyId",
        ciphertextForRecipient: "CiphertextForRecipient",
        keyMaterialId: "KeyMaterialId",
      },
    },
    { additionalProperties: s.json() },
  );
