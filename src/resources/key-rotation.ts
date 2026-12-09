import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsKeyManagementServiceKeyRotationApiSchema,
  type XAmzTargetAwsKeyManagementServiceKeyRotationApi,
} from "../models/xamz-target-aws-key-management-service-key-rotation-api.js";
import {
  xAmzTargetEnableKeyRotationSchema,
  type XAmzTargetEnableKeyRotation,
} from "../models/xamz-target-enable-key-rotation.js";
import {
  xAmzTargetListKeyRotationsSchema,
  type XAmzTargetListKeyRotations,
} from "../models/xamz-target-list-key-rotations.js";
import type { Servers } from "../servers.js";

export class KeyRotation {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Disable Key Rotation
   *
   * @remarks
   * Disables automatic rotation of the key material of the specified symmetric encryption KMS key.
   * Automatic key rotation is supported only on symmetric encryption KMS keys. You cannot enable
   * automatic rotation of asymmetric KMS keys, HMAC KMS keys, KMS keys with imported key material,
   * or KMS keys in a custom key store. To enable or disable automatic rotation of a set of related
   * multi-Region keys, set the property on the primary key. You can enable (EnableKeyRotation) and
   * disable automatic rotation of the key material in customer managed KMS keys. Key material
   * rotation of Amazon Web Services managed KMS keys is not configurable. KMS always rotates the
   * key material for every year. Rotation of Amazon Web Services owned KMS keys varies. In May
   * 2022, KMS changed the rotation schedule for Amazon Web Services managed keys from every three
   * years to every year. For details, see EnableKeyRotation. The KMS key that you use for this
   * operation must be in a compatible key state. For details, see Key states of KMS keys in the Key
   * Management Service Developer Guide. Cross-account use: No. You cannot perform this operation on
   * a KMS key in a different Amazon Web Services account. Required permissions:
   *
   * @returns Success
   *
   * @throws {@link KeyRotation.DisableKeyRotationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableKeyRotation(
    request: KeyRotation.DisableKeyRotationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, KeyRotation.DisableKeyRotationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisableKeyRotation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsKeyManagementServiceKeyRotationApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: KeyRotation.DisableKeyRotationError,
      },
      options,
    );
  }

  /**
   * Enable Key Rotation
   *
   * @remarks
   * Enables automatic rotation of the key material of the specified symmetric encryption KMS key.
   * By default, when you enable automatic rotation of a customer managed KMS key, KMS rotates the
   * key material of the KMS key one year (approximately 365 days) from the enable date and every
   * year thereafter. You can use the optional RotationPeriodInDays parameter to specify a custom
   * rotation period when you enable key rotation, or you can use RotationPeriodInDays to modify the
   * rotation period of a key that you previously enabled automatic key rotation on. You can monitor
   * rotation of the key material for your KMS keys in CloudTrail and Amazon CloudWatch. To disable
   * rotation of the key material in a customer managed KMS key, use the DisableKeyRotation
   * operation. You can use the GetKeyRotationStatus operation to identify any in progress
   * rotations. You can use the ListKeyRotations operation to view the details of completed
   * rotations. Automatic key rotation is supported only on symmetric encryption KMS keys. You
   * cannot enable automatic rotation of asymmetric KMS keys, HMAC KMS keys, KMS keys with imported
   * key material, or KMS keys in a custom key store. To enable or disable automatic rotation of a
   *
   * @returns Success
   *
   * @throws {@link KeyRotation.EnableKeyRotationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableKeyRotation(
    request: KeyRotation.EnableKeyRotationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, KeyRotation.EnableKeyRotationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#EnableKeyRotation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetEnableKeyRotationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: KeyRotation.EnableKeyRotationError,
      },
      options,
    );
  }

  /**
   * List Key Rotations
   *
   * @remarks
   * Returns information about the key materials associated with the specified KMS key. You can use
   * the optional IncludeKeyMaterial parameter to control which key materials are included in the
   * response. You must specify the KMS key in all requests. You can refine the key rotations list
   * by limiting the number of rotations returned. For detailed information about automatic and
   * on-demand key rotations, see Rotate KMS keys in the Key Management Service Developer Guide.
   * Cross-account use: No. You cannot perform this operation on a KMS key in a different Amazon Web
   * Services account. Required permissions: kms:ListKeyRotations (key policy) Related operations:
   * EnableKeyRotation DeleteImportedKeyMaterial DisableKeyRotation GetKeyRotationStatus
   * ImportKeyMaterial RotateKeyOnDemand Eventual consistency: The KMS API follows an eventual
   * consistency model. For more information, see KMS eventual consistency.
   *
   * @returns Success
   *
   * @throws {@link KeyRotation.ListKeyRotationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listKeyRotations(
    request: KeyRotation.ListKeyRotationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, KeyRotation.ListKeyRotationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListKeyRotations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListKeyRotationsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: KeyRotation.ListKeyRotationsError,
      },
      options,
    );
  }
}

export namespace KeyRotation {
  export type DisableKeyRotationRequestParams = {
    xAmzTarget: XAmzTargetAwsKeyManagementServiceKeyRotationApi;
  };

  export class DisableKeyRotationError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisableKeyRotationError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type EnableKeyRotationRequestParams = {
    xAmzTarget: XAmzTargetEnableKeyRotation;
  };

  export class EnableKeyRotationError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<EnableKeyRotationError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListKeyRotationsRequestParams = {
    xAmzTarget: XAmzTargetListKeyRotations;
  };

  export class ListKeyRotationsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListKeyRotationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
