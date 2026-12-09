import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  operationAwsKeyManagementServiceOperationsApiSchema,
  type OperationAwsKeyManagementServiceOperationsApi,
} from "./operation-aws-key-management-service-operations-api.js";

export type KeyLastUsageData = {
  /**
   * The last successful cryptographic operation the KMS key was used for. Absent if the key has not
   * been used since KMS began tracking.
   */
  operation?: OperationAwsKeyManagementServiceOperationsApi;
  /**
   * The date and time when the KMS key was most recently used for a successful cryptographic
   * operation. Absent if the key has not been used since KMS began tracking.
   */
  timestamp?: Date;
  /**
   * The CloudTrail eventId associated with the last successful cryptographic operation. Absent if
   * the key has not been used since KMS began tracking.
   */
  cloudTrailEventId?: string;
  /**
   * The KMS request ID associated with the last successful cryptographic operation. Absent if the
   * key has not been used since KMS began tracking.
   */
  kmsRequestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyLastUsageDataSchema: Schema<KeyLastUsageData> = s.object<KeyLastUsageData>(
  {
    operation: s.optional(s.lazy(() => operationAwsKeyManagementServiceOperationsApiSchema)),
    timestamp: s.optional(s.dateTime()),
    cloudTrailEventId: s.optional(s.string()),
    kmsRequestId: s.optional(s.string()),
    _keysMap: {
      operation: "Operation",
      timestamp: "Timestamp",
      cloudTrailEventId: "CloudTrailEventId",
      kmsRequestId: "KmsRequestId",
    },
  },
  { additionalProperties: s.json() },
);
