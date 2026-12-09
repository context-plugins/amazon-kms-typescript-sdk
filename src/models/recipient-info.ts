import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyEncryptionAlgorithmSchema, type KeyEncryptionAlgorithm } from "./key-encryption-algorithm.js";

export type RecipientInfo = {
  /**
   * The encryption algorithm that KMS should use with the public key for an Amazon Web Services
   * Nitro Enclave or NitroTPM to encrypt plaintext values for the response. The only valid value is
   * RSAES_OAEP_SHA_256.
   */
  keyEncryptionAlgorithm?: KeyEncryptionAlgorithm;
  /**
   * The attestation document for an Amazon Web Services Nitro Enclave or a NitroTPM. This document
   * includes the enclave's public key.
   */
  attestationDocument?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recipientInfoSchema: Schema<RecipientInfo> = s.object<RecipientInfo>(
  {
    keyEncryptionAlgorithm: s.optional(s.lazy(() => keyEncryptionAlgorithmSchema)),
    attestationDocument: s.optional(s.string()),
    _keysMap: {
      keyEncryptionAlgorithm: "KeyEncryptionAlgorithm",
      attestationDocument: "AttestationDocument",
    },
  },
  { additionalProperties: s.json() },
);
