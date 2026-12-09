import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type XksProxyAuthenticationCredentialType = {
  /** A unique identifier for the raw secret access key. */
  accessKeyId: string;
  /** A secret string of 43-64 characters. Valid characters are a-z, A-Z, 0-9, /, +, and =. */
  rawSecretAccessKey: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const xksProxyAuthenticationCredentialTypeSchema: Schema<XksProxyAuthenticationCredentialType> =
  s.object<XksProxyAuthenticationCredentialType>(
    {
      accessKeyId: s.string(),
      rawSecretAccessKey: s.string(),
      _keysMap: {
        accessKeyId: "AccessKeyId",
        rawSecretAccessKey: "RawSecretAccessKey",
      },
    },
    { additionalProperties: s.json() },
  );
