import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  keyPairSpecVariantFbrtgySchema,
  type KeyPairSpecVariantFbrtgy,
} from "./key-pair-spec-variant-fbrtgy.js";

export type GenerateDataKeyPairWithoutPlaintextResponse = {
  /**
   * The encrypted copy of the private key. When you use the HTTP API or the Amazon Web Services
   * CLI, the value is Base64-encoded. Otherwise, it is not Base64-encoded.
   */
  privateKeyCiphertextBlob?: string;
  /**
   * The public key (in plaintext). When you use the HTTP API or the Amazon Web Services CLI, the
   * value is Base64-encoded. Otherwise, it is not Base64-encoded.
   */
  publicKey?: string;
  /** The Amazon Resource Name (key ARN) of the KMS key that encrypted the private key. */
  keyId?: string;
  /** The type of data key pair that was generated. */
  keyPairSpec?: KeyPairSpecVariantFbrtgy;
  /** The identifier of the key material used to encrypt the private key. */
  keyMaterialId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generateDataKeyPairWithoutPlaintextResponseSchema: Schema<GenerateDataKeyPairWithoutPlaintextResponse> =
  s.object<GenerateDataKeyPairWithoutPlaintextResponse>(
    {
      privateKeyCiphertextBlob: s.optional(s.string()),
      publicKey: s.optional(s.string()),
      keyId: s.optional(s.string()),
      keyPairSpec: s.optional(s.lazy(() => keyPairSpecVariantFbrtgySchema)),
      keyMaterialId: s.optional(s.string()),
      _keysMap: {
        privateKeyCiphertextBlob: "PrivateKeyCiphertextBlob",
        publicKey: "PublicKey",
        keyId: "KeyId",
        keyPairSpec: "KeyPairSpec",
        keyMaterialId: "KeyMaterialId",
      },
    },
    { additionalProperties: s.json() },
  );
