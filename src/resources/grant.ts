import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsKeyManagementServiceGrantApiSchema,
  type XAmzTargetAwsKeyManagementServiceGrantApi,
} from "../models/xamz-target-aws-key-management-service-grant-api.js";
import { xAmzTargetListGrantsSchema, type XAmzTargetListGrants } from "../models/xamz-target-list-grants.js";
import {
  xAmzTargetRetireGrantSchema,
  type XAmzTargetRetireGrant,
} from "../models/xamz-target-retire-grant.js";
import {
  xAmzTargetRevokeGrantSchema,
  type XAmzTargetRevokeGrant,
} from "../models/xamz-target-revoke-grant.js";
import type { Servers } from "../servers.js";

export class Grant {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Grant
   *
   * @remarks
   * Adds a grant to a KMS key. A grant is a policy instrument that allows Amazon Web Services
   * principals to use KMS keys in cryptographic operations. It also can allow them to view a KMS
   * key (DescribeKey) and create and manage grants. When authorizing access to a KMS key, grants
   * are considered along with key policies and IAM policies. Grants are often used for temporary
   * permissions because you can create one, use its permissions, and delete it without changing
   * your key policies or IAM policies. You can create a grant for an Amazon Web Services principal
   * (IAM user, IAM role, or Amazon Web Services account) by specifying the GranteePrincipal
   * parameter. You can also create a grant for an Amazon Web Services service principal by
   * specifying the GranteeServicePrincipal parameter. For detailed information about grants,
   * including grant terminology, see Grants in KMS in the Key Management Service Developer Guide .
   * For examples of creating grants in several programming languages, see Use CreateGrant with an
   * Amazon Web Services SDK or CLI. The CreateGrant operation returns a GrantToken and a GrantId.
   * When you create, retire, or revoke a grant, there might be a brief delay, usually less than
   * five
   *
   * @returns Success
   *
   * @throws {@link Grant.CreateGrantError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createGrant(
    request: Grant.CreateGrantRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Grant.CreateGrantError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateGrant"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsKeyManagementServiceGrantApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Grant.CreateGrantError,
      },
      options,
    );
  }

  /**
   * List Grants
   *
   * @remarks
   * Gets a list of all grants for the specified KMS key. You must specify the KMS key in all
   * requests. You can filter the grant list by grant ID, grantee principal, or grantee service
   * principal. For detailed information about grants, including grant terminology, see Grants in
   * KMS in the Key Management Service Developer Guide . For examples of creating grants in several
   * programming languages, see Use CreateGrant with an Amazon Web Services SDK or CLI. When a grant
   * is created with the GranteePrincipal field, the ListGrants response usually contains the user
   * or role designated as the grantee principal in the grant. However, if the grantee principal is
   * an Amazon Web Services service, the GranteePrincipal field contains an Amazon Web Services
   * service principal, which might correspond to several different grantee principals, such as an
   * IAM user, IAM role, or Amazon Web Services account. When a grant is created with the
   * GranteeServicePrincipal field, the ListGrants response always includes a
   * GranteeServicePrincipal that indicates the grantee is actually an Amazon Web Services service
   * principal. Cross-account use: Yes. To perform this operation on a KMS key in a different Amazon
   * Web Services a
   *
   * @returns Success
   *
   * @throws {@link Grant.ListGrantsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listGrants(
    request: Grant.ListGrantsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Grant.ListGrantsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListGrants"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListGrantsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Grant.ListGrantsError,
      },
      options,
    );
  }

  /**
   * Retire Grant
   *
   * @remarks
   * Deletes a grant. Typically, you retire a grant when you no longer need its permissions. To
   * identify the grant to retire, use a grant token, or both the grant ID and a key identifier (key
   * ID or key ARN) of the KMS key. The CreateGrant operation returns both values. This operation
   * can be called by the retiring principal for a grant, by the grantee principal if the grant
   * allows the RetireGrant operation, and by the Amazon Web Services account in which the grant is
   * created. It can also be called by principals to whom permission for retiring a grant is
   * delegated. For detailed information about grants, including grant terminology, see Grants in
   * KMS in the Key Management Service Developer Guide . For examples of creating grants in several
   * programming languages, see Use CreateGrant with an Amazon Web Services SDK or CLI.
   * Cross-account use: Yes. You can retire a grant on a KMS key in a different Amazon Web Services
   * account. Required permissions: Permission to retire a grant is determined primarily by the
   * grant. For details, see Retiring and revoking grants in the Key Management Service Developer
   * Guide. Related operations: CreateGrant ListGrants ListRetirableGrants RevokeGrant Eventual
   * consi
   *
   * @returns Success
   *
   * @throws {@link Grant.RetireGrantError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retireGrant(
    request: Grant.RetireGrantRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Grant.RetireGrantError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RetireGrant"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRetireGrantSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Grant.RetireGrantError,
      },
      options,
    );
  }

  /**
   * Revoke Grant
   *
   * @remarks
   * Deletes the specified grant. You revoke a grant to terminate the permissions that the grant
   * allows. For more information, see Retiring and revoking grants in the Key Management Service
   * Developer Guide . When you create, retire, or revoke a grant, there might be a brief delay,
   * usually less than five minutes, until the grant is available throughout KMS. This state is
   * known as eventual consistency. For details, see Eventual consistency in the Key Management
   * Service Developer Guide . For detailed information about grants, including grant terminology,
   * see Grants in KMS in the Key Management Service Developer Guide . For examples of creating
   * grants in several programming languages, see Use CreateGrant with an Amazon Web Services SDK or
   * CLI. Cross-account use: Yes. To perform this operation on a KMS key in a different Amazon Web
   * Services account, specify the key ARN in the value of the KeyId parameter. Required
   * permissions: kms:RevokeGrant (key policy). Related operations: CreateGrant ListGrants
   * ListRetirableGrants RetireGrant Eventual consistency: The KMS API follows an eventual
   * consistency model. For more information, see KMS eventual consistency.
   *
   * @returns Success
   *
   * @throws {@link Grant.RevokeGrantError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  revokeGrant(
    request: Grant.RevokeGrantRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Grant.RevokeGrantError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RevokeGrant"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRevokeGrantSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Grant.RevokeGrantError,
      },
      options,
    );
  }
}

export namespace Grant {
  export type CreateGrantRequestParams = {
    xAmzTarget: XAmzTargetAwsKeyManagementServiceGrantApi;
  };

  export class CreateGrantError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error409", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGrantError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListGrantsRequestParams = {
    xAmzTarget: XAmzTargetListGrants;
  };

  export class ListGrantsError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGrantsError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type RetireGrantRequestParams = {
    xAmzTarget: XAmzTargetRetireGrant;
  };

  export class RetireGrantError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetireGrantError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type RevokeGrantRequestParams = {
    xAmzTarget: XAmzTargetRevokeGrant;
  };

  export class RevokeGrantError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error412", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RevokeGrantError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
