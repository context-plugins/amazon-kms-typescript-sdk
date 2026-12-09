import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetKeyRotationStatusResponse = {
  /** A Boolean value that specifies whether key rotation is enabled. */
  keyRotationEnabled?: boolean;
  /** Identifies the specified symmetric encryption KMS key. */
  keyId?: string;
  /** The number of days between each automatic rotation. The default value is 365 days. */
  rotationPeriodInDays?: number;
  /** The next date that KMS will automatically rotate the key material. */
  nextRotationDate?: Date;
  /**
   * Identifies the date and time that an in progress on-demand rotation was initiated. KMS uses a
   * background process to perform rotations. As a result, there might be a slight delay between
   * initiating on-demand key rotation and the rotation's completion. Once the on-demand rotation is
   * complete, KMS removes this field from the response. You can use ListKeyRotations to view the
   * details of the completed on-demand rotation.
   */
  onDemandRotationStartDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getKeyRotationStatusResponseSchema: Schema<GetKeyRotationStatusResponse> =
  s.object<GetKeyRotationStatusResponse>(
    {
      keyRotationEnabled: s.optional(s.boolean()),
      keyId: s.optional(s.string()),
      rotationPeriodInDays: s.optional(s.int()),
      nextRotationDate: s.optional(s.dateTime()),
      onDemandRotationStartDate: s.optional(s.dateTime()),
      _keysMap: {
        keyRotationEnabled: "KeyRotationEnabled",
        keyId: "KeyId",
        rotationPeriodInDays: "RotationPeriodInDays",
        nextRotationDate: "NextRotationDate",
        onDemandRotationStartDate: "OnDemandRotationStartDate",
      },
    },
    { additionalProperties: s.json() },
  );
