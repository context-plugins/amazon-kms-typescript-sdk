import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetKeyPolicyResponse = {
  /** A key policy document in JSON format. */
  policy?: string;
  /** The name of the key policy. The only valid value is default. */
  policyName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getKeyPolicyResponseSchema: Schema<GetKeyPolicyResponse> = s.object<GetKeyPolicyResponse>(
  {
    policy: s.optional(s.string()),
    policyName: s.optional(s.string()),
    _keysMap: {
      policy: "Policy",
      policyName: "PolicyName",
    },
  },
  { additionalProperties: s.json() },
);
