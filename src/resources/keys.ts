import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsKeyManagementServiceKeysApiSchema,
  type XAmzTargetAwsKeyManagementServiceKeysApi,
} from "../models/xamz-target-aws-key-management-service-keys-api.js";
import {
  xAmzTargetDescribeKeySchema,
  type XAmzTargetDescribeKey,
} from "../models/xamz-target-describe-key.js";
import { xAmzTargetDisableKeySchema, type XAmzTargetDisableKey } from "../models/xamz-target-disable-key.js";
import { xAmzTargetEnableKeySchema, type XAmzTargetEnableKey } from "../models/xamz-target-enable-key.js";
import { xAmzTargetListKeysSchema, type XAmzTargetListKeys } from "../models/xamz-target-list-keys.js";
import {
  xAmzTargetReplicateKeySchema,
  type XAmzTargetReplicateKey,
} from "../models/xamz-target-replicate-key.js";
import {
  xAmzTargetRotateKeyOnDemandSchema,
  type XAmzTargetRotateKeyOnDemand,
} from "../models/xamz-target-rotate-key-on-demand.js";
import {
  xAmzTargetScheduleKeyDeletionSchema,
  type XAmzTargetScheduleKeyDeletion,
} from "../models/xamz-target-schedule-key-deletion.js";
import type { Servers } from "../servers.js";

export class Keys {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Key
   *
   * @remarks
   * Creates a unique customer managed KMS key in your Amazon Web Services account and Region. You
   * can use a KMS key in cryptographic operations, such as encryption and signing. Some Amazon Web
   * Services services let you use KMS keys that you create and manage to protect your service
   * resources. A KMS key is a logical representation of a cryptographic key. In addition to the key
   * material used in cryptographic operations, a KMS key includes metadata, such as the key ID, key
   * policy, creation date, description, and key state. Use the parameters of CreateKey to specify
   * the type of KMS key, the source of its key material, its key policy, description, tags, and
   * other properties. KMS has replaced the term customer master key (CMK) with Key Management
   * Service key and KMS key. The concept has not changed. To prevent breaking changes, KMS is
   * keeping some variations of this term. To create different types of KMS keys, use the following
   * guidance: Symmetric encryption KMS key By default, CreateKey creates a symmetric encryption KMS
   * key with key material that KMS generates. This is the basic and most widely used type of KMS
   * key, and provides the best performance. To create a symmetric encryption KMS ke
   *
   * @returns Success
   *
   * @throws {@link Keys.CreateKeyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createKey(
    request: Keys.CreateKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Keys.CreateKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsKeyManagementServiceKeysApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Keys.CreateKeyError,
      },
      options,
    );
  }

  /**
   * Describe Key
   *
   * @remarks
   * Provides detailed information about a KMS key. You can run DescribeKey on a customer managed
   * key or an Amazon Web Services managed key. This detailed information includes the key ARN,
   * creation date (and deletion date, if applicable), the key state, and the origin and expiration
   * date (if any) of the key material. It includes fields, like KeySpec, that help you distinguish
   * different types of KMS keys. It also displays the key usage (encryption, signing, or generating
   * and verifying MACs) and the algorithms that the KMS key supports. For multi-Region keys,
   * DescribeKey displays the primary key and all related replica keys. For KMS keys in CloudHSM key
   * stores, it includes information about the key store, such as the key store ID and the CloudHSM
   * cluster ID. For KMS keys in external key stores, it includes the custom key store ID and the ID
   * of the external key. DescribeKey does not return the following information: Aliases associated
   * with the KMS key. To get this information, use ListAliases. Whether automatic key rotation is
   * enabled on the KMS key. To get this information, use GetKeyRotationStatus. Also, some key
   * states prevent a KMS key from being automatically rotated. For details, see
   *
   * @returns Success
   *
   * @throws {@link Keys.DescribeKeyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeKey(
    request: Keys.DescribeKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Keys.DescribeKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeKeySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Keys.DescribeKeyError,
      },
      options,
    );
  }

  /**
   * Disable Key
   *
   * @remarks
   * Sets the state of a KMS key to disabled. This change temporarily prevents use of the KMS key
   * for cryptographic operations. The KMS key that you use for this operation must be in a
   * compatible key state. For more information about how key state affects the use of a KMS key,
   * see Key states of KMS keys in the Key Management Service Developer Guide . Cross-account use:
   * No. You cannot perform this operation on a KMS key in a different Amazon Web Services account.
   * Required permissions: kms:DisableKey (key policy) Related operations: EnableKey Eventual
   * consistency: The KMS API follows an eventual consistency model. For more information, see KMS
   * eventual consistency.
   *
   * @returns Success
   *
   * @throws {@link Keys.DisableKeyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableKey(
    request: Keys.DisableKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Keys.DisableKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisableKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDisableKeySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Keys.DisableKeyError,
      },
      options,
    );
  }

  /**
   * Enable Key
   *
   * @remarks
   * Sets the key state of a KMS key to enabled. This allows you to use the KMS key for
   * cryptographic operations. The KMS key that you use for this operation must be in a compatible
   * key state. For details, see Key states of KMS keys in the Key Management Service Developer
   * Guide. Cross-account use: No. You cannot perform this operation on a KMS key in a different
   * Amazon Web Services account. Required permissions: kms:EnableKey (key policy) Related
   * operations: DisableKey Eventual consistency: The KMS API follows an eventual consistency model.
   * For more information, see KMS eventual consistency.
   *
   * @returns Success
   *
   * @throws {@link Keys.EnableKeyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableKey(
    request: Keys.EnableKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Keys.EnableKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#EnableKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetEnableKeySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Keys.EnableKeyError,
      },
      options,
    );
  }

  /**
   * List Keys
   *
   * @remarks
   * Gets a list of all KMS keys in the caller's Amazon Web Services account and Region.
   * Cross-account use: No. You cannot perform this operation on a KMS key in a different Amazon Web
   * Services account. Required permissions: kms:ListKeys (IAM policy) Related operations: CreateKey
   * DescribeKey ListAliases ListResourceTags Eventual consistency: The KMS API follows an eventual
   * consistency model. For more information, see KMS eventual consistency.
   *
   * @returns Success
   *
   * @throws {@link Keys.ListKeysError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listKeys(
    request: Keys.ListKeysRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Keys.ListKeysError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListKeys"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListKeysSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Keys.ListKeysError,
      },
      options,
    );
  }

  /**
   * Replicate Key
   *
   * @remarks
   * Replicates a multi-Region key into the specified Region. This operation creates a multi-Region
   * replica key based on a multi-Region primary key in a different Region of the same Amazon Web
   * Services partition. You can create multiple replicas of a primary key, but each must be in a
   * different Region. To create a multi-Region primary key, use the CreateKey operation. This
   * operation supports multi-Region keys, an KMS feature that lets you create multiple
   * interoperable KMS keys in different Amazon Web Services Regions. Because these KMS keys have
   * the same key ID, key material, and other metadata, you can use them interchangeably to encrypt
   * data in one Amazon Web Services Region and decrypt it in a different Amazon Web Services Region
   * without re-encrypting the data or making a cross-Region call. For more information about
   * multi-Region keys, see Multi-Region keys in KMS in the Key Management Service Developer Guide.
   * A replica key is a fully-functional KMS key that can be used independently of its primary and
   * peer replica keys. A primary key and its replica keys share properties that make them
   * interoperable. They have the same key ID and key material. They also have the same key spec,
   * key u
   *
   * @returns Success
   *
   * @throws {@link Keys.ReplicateKeyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  replicateKey(
    request: Keys.ReplicateKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Keys.ReplicateKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ReplicateKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetReplicateKeySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Keys.ReplicateKeyError,
      },
      options,
    );
  }

  /**
   * Rotate Key On Demand
   *
   * @remarks
   * Immediately initiates rotation of the key material of the specified symmetric encryption KMS
   * key. You can perform on-demand rotation of the key material in customer managed KMS keys,
   * regardless of whether or not automatic key rotation is enabled. On-demand rotations do not
   * change existing automatic rotation schedules. For example, consider a KMS key that has
   * automatic key rotation enabled with a rotation period of 730 days. If the key is scheduled to
   * automatically rotate on April 14, 2024, and you perform an on-demand rotation on April 10,
   * 2024, the key will automatically rotate, as scheduled, on April 14, 2024 and every 730 days
   * thereafter. You can perform on-demand key rotation a maximum of 25 times per KMS key. You can
   * use the KMS console to view the number of remaining on-demand rotations available for a KMS
   * key. You can use GetKeyRotationStatus to identify any in progress on-demand rotations. You can
   * use ListKeyRotations to identify the date that completed on-demand rotations were performed.
   * You can monitor rotation of the key material for your KMS keys in CloudTrail and Amazon
   * CloudWatch. On-demand key rotation is supported only on symmetric encryption KMS keys. You
   * cannot pe
   *
   * @returns Success
   *
   * @throws {@link Keys.RotateKeyOnDemandError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rotateKeyOnDemand(
    request: Keys.RotateKeyOnDemandRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Keys.RotateKeyOnDemandError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RotateKeyOnDemand"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRotateKeyOnDemandSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Keys.RotateKeyOnDemandError,
      },
      options,
    );
  }

  /**
   * Schedule Key Deletion
   *
   * @remarks
   * Schedules the deletion of a KMS key. By default, KMS applies a waiting period of 30 days, but
   * you can specify a waiting period of 7-30 days. When this operation is successful, the key state
   * of the KMS key changes to PendingDeletion and the key can't be used in any cryptographic
   * operations. It remains in this state for the duration of the waiting period. Before the waiting
   * period ends, you can use CancelKeyDeletion to cancel the deletion of the KMS key. After the
   * waiting period ends, KMS deletes the KMS key, its key material, and all KMS data associated
   * with it, including all aliases that refer to it. Deleting a KMS key is a destructive and
   * potentially dangerous operation. When a KMS key is deleted, all data that was encrypted under
   * the KMS key is unrecoverable. (The only exception is a multi-Region replica key, or an
   * asymmetric or HMAC KMS key with imported key material.) To prevent the use of a KMS key without
   * deleting it, use DisableKey. You can schedule the deletion of a multi-Region primary key and
   * its replica keys at any time. However, KMS will not delete a multi-Region primary key with
   * existing replica keys. If you schedule the deletion of a primary key with replicas, its key
   *
   * @returns Success
   *
   * @throws {@link Keys.ScheduleKeyDeletionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  scheduleKeyDeletion(
    request: Keys.ScheduleKeyDeletionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Keys.ScheduleKeyDeletionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ScheduleKeyDeletion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetScheduleKeyDeletionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Keys.ScheduleKeyDeletionError,
      },
      options,
    );
  }
}

export namespace Keys {
  export type CreateKeyRequestParams = {
    xAmzTarget: XAmzTargetAwsKeyManagementServiceKeysApi;
  };

  export class CreateKeyError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateKeyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeKeyRequestParams = {
    xAmzTarget: XAmzTargetDescribeKey;
  };

  export class DescribeKeyError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeKeyError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DisableKeyRequestParams = {
    xAmzTarget: XAmzTargetDisableKey;
  };

  export class DisableKeyError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisableKeyError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type EnableKeyRequestParams = {
    xAmzTarget: XAmzTargetEnableKey;
  };

  export class EnableKeyError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<EnableKeyError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListKeysRequestParams = {
    xAmzTarget: XAmzTargetListKeys;
  };

  export class ListKeysError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListKeysError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ReplicateKeyRequestParams = {
    xAmzTarget: XAmzTargetReplicateKey;
  };

  export class ReplicateKeyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ReplicateKeyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type RotateKeyOnDemandRequestParams = {
    xAmzTarget: XAmzTargetRotateKeyOnDemand;
  };

  export class RotateKeyOnDemandError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error503", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RotateKeyOnDemandError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ScheduleKeyDeletionRequestParams = {
    xAmzTarget: XAmzTargetScheduleKeyDeletion;
  };

  export class ScheduleKeyDeletionError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ScheduleKeyDeletionError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
