import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  keyPairSpecVariantFbrtgySchema,
  type KeyPairSpecVariantFbrtgy,
} from "./key-pair-spec-variant-fbrtgy.js";

export type GenerateDataKeyPairResponse = {
  /**
   * The encrypted copy of the private key. When you use the HTTP API or the Amazon Web Services
   * CLI, the value is Base64-encoded. Otherwise, it is not Base64-encoded.
   */
  privateKeyCiphertextBlob?: string;
  /**
   * The plaintext copy of the private key. When you use the HTTP API or the Amazon Web Services
   * CLI, the value is Base64-encoded. Otherwise, it is not Base64-encoded. If the response includes
   * the CiphertextForRecipient field, the PrivateKeyPlaintext field is null or empty.
   */
  privateKeyPlaintext?: string;
  /**
   * The public key (in plaintext). When you use the HTTP API or the Amazon Web Services CLI, the
   * value is Base64-encoded. Otherwise, it is not Base64-encoded.
   */
  publicKey?: string;
  /** The Amazon Resource Name (key ARN) of the KMS key that encrypted the private key. */
  keyId?: string;
  /** The type of data key pair that was generated. */
  keyPairSpec?: KeyPairSpecVariantFbrtgy;
  /**
   * The plaintext private data key encrypted with the public key from the attestation document.
   * This ciphertext can be decrypted only by using a private key from the attested environment.
   * This field is included in the response only when the Recipient parameter in the request
   * includes a valid attestation document from an Amazon Web Services Nitro enclave or NitroTPM.
   * For information about the interaction between KMS and Amazon Web Services Nitro Enclaves or
   * Amazon Web Services NitroTPM, see Cryptographic attestation support in KMS in the Key
   * Management Service Developer Guide.
   */
  ciphertextForRecipient?: string;
  /** The identifier of the key material used to encrypt the private key. */
  keyMaterialId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generateDataKeyPairResponseSchema: Schema<GenerateDataKeyPairResponse> =
  s.object<GenerateDataKeyPairResponse>(
    {
      privateKeyCiphertextBlob: s.optional(s.string()),
      privateKeyPlaintext: s.optional(s.string()),
      publicKey: s.optional(s.string()),
      keyId: s.optional(s.string()),
      keyPairSpec: s.optional(s.lazy(() => keyPairSpecVariantFbrtgySchema)),
      ciphertextForRecipient: s.optional(s.string()),
      keyMaterialId: s.optional(s.string()),
      _keysMap: {
        privateKeyCiphertextBlob: "PrivateKeyCiphertextBlob",
        privateKeyPlaintext: "PrivateKeyPlaintext",
        publicKey: "PublicKey",
        keyId: "KeyId",
        keyPairSpec: "KeyPairSpec",
        ciphertextForRecipient: "CiphertextForRecipient",
        keyMaterialId: "KeyMaterialId",
      },
    },
    { additionalProperties: s.json() },
  );
