import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyStateSchema, type KeyState } from "./key-state.js";

export type ScheduleKeyDeletionResponse = {
  /** The Amazon Resource Name (key ARN) of the KMS key whose deletion is scheduled. */
  keyId?: string;
  /**
   * The date and time after which KMS deletes the KMS key. If the KMS key is a multi-Region primary
   * key with replica keys, this field does not appear. The deletion date for the primary key isn't
   * known until its last replica key is deleted.
   */
  deletionDate?: Date;
  /**
   * The current status of the KMS key. For more information about how key state affects the use of
   * a KMS key, see Key states of KMS keys in the Key Management Service Developer Guide.
   */
  keyState?: KeyState;
  /**
   * The waiting period before the KMS key is deleted. If the KMS key is a multi-Region primary key
   * with replicas, the waiting period begins when the last of its replica keys is deleted.
   * Otherwise, the waiting period begins immediately.
   */
  pendingWindowInDays?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduleKeyDeletionResponseSchema: Schema<ScheduleKeyDeletionResponse> =
  s.object<ScheduleKeyDeletionResponse>(
    {
      keyId: s.optional(s.string()),
      deletionDate: s.optional(s.dateTime()),
      keyState: s.optional(s.lazy(() => keyStateSchema)),
      pendingWindowInDays: s.optional(s.int()),
      _keysMap: {
        keyId: "KeyId",
        deletionDate: "DeletionDate",
        keyState: "KeyState",
        pendingWindowInDays: "PendingWindowInDays",
      },
    },
    { additionalProperties: s.json() },
  );
