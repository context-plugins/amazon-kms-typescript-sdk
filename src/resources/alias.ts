import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDeleteAliasSchema,
  type XAmzTargetDeleteAlias,
} from "../models/xamz-target-delete-alias.js";
import {
  xAmzTargetUpdateAliasSchema,
  type XAmzTargetUpdateAlias,
} from "../models/xamz-target-update-alias.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class Alias {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Alias
   *
   * @remarks
   * Creates a friendly name for a KMS key. Adding, deleting, or updating an alias can allow or deny
   * permission to the KMS key. For details, see ABAC for KMS in the Key Management Service
   * Developer Guide. You can use an alias to identify a KMS key in the KMS console, in the
   * DescribeKey operation and in cryptographic operations, such as Encrypt and GenerateDataKey. You
   * can also change the KMS key that's associated with the alias (UpdateAlias) or delete the alias
   * (DeleteAlias) at any time. These operations don't affect the underlying KMS key. You can
   * associate the alias with any customer managed key in the same Amazon Web Services Region. Each
   * alias is associated with only one KMS key at a time, but a KMS key can have multiple aliases. A
   * valid KMS key is required. You can't create an alias without a KMS key. The alias must be
   * unique in the account and Region, but you can have aliases with the same name in different
   * Regions. For detailed information about aliases, see Aliases in KMS in the Key Management
   * Service Developer Guide. This operation does not return a response. To get the alias that you
   * created, use the ListAliases operation. The KMS key that you use for this operation must be in
   *
   * @returns Success
   *
   * @throws {@link Alias.CreateAliasError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAlias(
    request: Alias.CreateAliasRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Alias.CreateAliasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateAlias"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Alias.CreateAliasError,
      },
      options,
    );
  }

  /**
   * Delete Alias
   *
   * @remarks
   * Deletes the specified alias. Adding, deleting, or updating an alias can allow or deny
   * permission to the KMS key. For details, see ABAC for KMS in the Key Management Service
   * Developer Guide. Because an alias is not a property of a KMS key, you can delete and change the
   * aliases of a KMS key without affecting the KMS key. Also, aliases do not appear in the response
   * from the DescribeKey operation. To get the aliases of all KMS keys, use the ListAliases
   * operation. Each KMS key can have multiple aliases. To change the alias of a KMS key, use
   * DeleteAlias to delete the current alias and CreateAlias to create a new alias. To associate an
   * existing alias with a different KMS key, call UpdateAlias. Cross-account use: No. You cannot
   * perform this operation on an alias in a different Amazon Web Services account. Required
   * permissions kms:DeleteAlias on the alias (IAM policy). kms:DeleteAlias on the KMS key (key
   * policy). For details, see Controlling access to aliases in the Key Management Service Developer
   * Guide. Related operations: CreateAlias ListAliases UpdateAlias Eventual consistency: The KMS
   * API follows an eventual consistency model. For more information, see KMS eventual consistency.
   *
   * @returns Success
   *
   * @throws {@link Alias.DeleteAliasError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAlias(
    request: Alias.DeleteAliasRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Alias.DeleteAliasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteAlias"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteAliasSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Alias.DeleteAliasError,
      },
      options,
    );
  }

  /**
   * Update Alias
   *
   * @remarks
   * Associates an existing KMS alias with a different KMS key. Each alias is associated with only
   * one KMS key at a time, although a KMS key can have multiple aliases. The alias and the KMS key
   * must be in the same Amazon Web Services account and Region. Adding, deleting, or updating an
   * alias can allow or deny permission to the KMS key. For details, see ABAC for KMS in the Key
   * Management Service Developer Guide. The current and new KMS key must be the same type (both
   * symmetric or both asymmetric or both HMAC), and they must have the same key usage. This
   * restriction prevents errors in code that uses aliases. If you must assign an alias to a
   * different type of KMS key, use DeleteAlias to delete the old alias and CreateAlias to create a
   * new alias. You cannot use UpdateAlias to change an alias name. To change an alias name, use
   * DeleteAlias to delete the old alias and CreateAlias to create a new alias. Because an alias is
   * not a property of a KMS key, you can create, update, and delete the aliases of a KMS key
   * without affecting the KMS key. Also, aliases do not appear in the response from the DescribeKey
   * operation. To get the aliases of all KMS keys in the account, use the ListAliases operation
   *
   * @returns Success
   *
   * @throws {@link Alias.UpdateAliasError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAlias(
    request: Alias.UpdateAliasRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Alias.UpdateAliasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateAlias"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateAliasSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Alias.UpdateAliasError,
      },
      options,
    );
  }
}

export namespace Alias {
  export type CreateAliasRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class CreateAliasError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error503", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAliasError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DeleteAliasRequestParams = {
    xAmzTarget: XAmzTargetDeleteAlias;
  };

  export class DeleteAliasError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error500", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAliasError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UpdateAliasRequestParams = {
    xAmzTarget: XAmzTargetUpdateAlias;
  };

  export class UpdateAliasError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error500", undefined>
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAliasError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
