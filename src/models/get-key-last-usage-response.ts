import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyLastUsageDataSchema, type KeyLastUsageData } from "./key-last-usage-data.js";

export type GetKeyLastUsageResponse = {
  /** The globally unique identifier for the KMS key. */
  keyId?: string;
  keyLastUsage?: KeyLastUsageData;
  /**
   * The date from which KMS began recording cryptographic activity for this key, or the date the
   * KMS key was created, whichever is later.
   */
  trackingStartDate?: Date;
  /** The date and time when the KMS key was created. */
  keyCreationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getKeyLastUsageResponseSchema: Schema<GetKeyLastUsageResponse> =
  s.object<GetKeyLastUsageResponse>(
    {
      keyId: s.optional(s.string()),
      keyLastUsage: s.optional(s.lazy(() => keyLastUsageDataSchema)),
      trackingStartDate: s.optional(s.dateTime()),
      keyCreationDate: s.optional(s.dateTime()),
      _keysMap: {
        keyId: "KeyId",
        keyLastUsage: "KeyLastUsage",
        trackingStartDate: "TrackingStartDate",
        keyCreationDate: "KeyCreationDate",
      },
    },
    { additionalProperties: s.json() },
  );
