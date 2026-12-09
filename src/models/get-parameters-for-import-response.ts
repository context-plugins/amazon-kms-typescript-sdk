import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetParametersForImportResponse = {
  /**
   * The Amazon Resource Name (key ARN) of the KMS key to use in a subsequent ImportKeyMaterial
   * request. This is the same KMS key specified in the GetParametersForImport request.
   */
  keyId?: string;
  /** The import token to send in a subsequent ImportKeyMaterial request. */
  importToken?: string;
  /**
   * The public key to use to encrypt the key material before importing it with ImportKeyMaterial.
   */
  publicKey?: string;
  /**
   * The time at which the import token and public key are no longer valid. After this time, you
   * cannot use them to make an ImportKeyMaterial request and you must send another
   * GetParametersForImport request to get new ones.
   */
  parametersValidTo?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getParametersForImportResponseSchema: Schema<GetParametersForImportResponse> =
  s.object<GetParametersForImportResponse>(
    {
      keyId: s.optional(s.string()),
      importToken: s.optional(s.string()),
      publicKey: s.optional(s.string()),
      parametersValidTo: s.optional(s.dateTime()),
      _keysMap: {
        keyId: "KeyId",
        importToken: "ImportToken",
        publicKey: "PublicKey",
        parametersValidTo: "ParametersValidTo",
      },
    },
    { additionalProperties: s.json() },
  );
