import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsKeyManagementServiceKeyPolicyApiSchema,
  type XAmzTargetAwsKeyManagementServiceKeyPolicyApi,
} from "../models/xamz-target-aws-key-management-service-key-policy-api.js";
import {
  xAmzTargetListKeyPoliciesSchema,
  type XAmzTargetListKeyPolicies,
} from "../models/xamz-target-list-key-policies.js";
import {
  xAmzTargetPutKeyPolicySchema,
  type XAmzTargetPutKeyPolicy,
} from "../models/xamz-target-put-key-policy.js";
import type { Servers } from "../servers.js";

export class KeyPolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Key Policy
   *
   * @remarks
   * Gets a key policy attached to the specified KMS key. Cross-account use: No. You cannot perform
   * this operation on a KMS key in a different Amazon Web Services account. Required permissions:
   * kms:GetKeyPolicy (key policy) Related operations: PutKeyPolicy Eventual consistency: The KMS
   * API follows an eventual consistency model. For more information, see KMS eventual consistency.
   *
   * @returns Success
   *
   * @throws {@link KeyPolicy.GetKeyPolicyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getKeyPolicy(
    request: KeyPolicy.GetKeyPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, KeyPolicy.GetKeyPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetKeyPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsKeyManagementServiceKeyPolicyApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: KeyPolicy.GetKeyPolicyError,
      },
      options,
    );
  }

  /**
   * List Key Policies
   *
   * @remarks
   * Gets the names of the key policies that are attached to a KMS key. This operation is designed
   * to get policy names that you can use in a GetKeyPolicy operation. However, the only valid
   * policy name is default. Cross-account use: No. You cannot perform this operation on a KMS key
   * in a different Amazon Web Services account. Required permissions: kms:ListKeyPolicies (key
   * policy) Related operations: GetKeyPolicy PutKeyPolicy Eventual consistency: The KMS API follows
   * an eventual consistency model. For more information, see KMS eventual consistency.
   *
   * @returns Success
   *
   * @throws {@link KeyPolicy.ListKeyPoliciesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listKeyPolicies(
    request: KeyPolicy.ListKeyPoliciesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, KeyPolicy.ListKeyPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListKeyPolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListKeyPoliciesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: KeyPolicy.ListKeyPoliciesError,
      },
      options,
    );
  }

  /**
   * Put Key Policy
   *
   * @remarks
   * Attaches a key policy to the specified KMS key. For more information about key policies, see
   * Key Policies in the Key Management Service Developer Guide. For help writing and formatting a
   * JSON policy document, see the IAM JSON Policy Reference in the Identity and Access Management
   * User Guide . For examples of adding a key policy in multiple programming languages, see Use
   * PutKeyPolicy with an Amazon Web Services SDK or CLI in the Key Management Service Developer
   * Guide. Cross-account use: No. You cannot perform this operation on a KMS key in a different
   * Amazon Web Services account. Required permissions: kms:PutKeyPolicy (key policy) Related
   * operations: GetKeyPolicy Eventual consistency: The KMS API follows an eventual consistency
   * model. For more information, see KMS eventual consistency.
   *
   * @returns Success
   *
   * @throws {@link KeyPolicy.PutKeyPolicyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putKeyPolicy(
    request: KeyPolicy.PutKeyPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, KeyPolicy.PutKeyPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutKeyPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutKeyPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: KeyPolicy.PutKeyPolicyError,
      },
      options,
    );
  }
}

export namespace KeyPolicy {
  export type GetKeyPolicyRequestParams = {
    xAmzTarget: XAmzTargetAwsKeyManagementServiceKeyPolicyApi;
  };

  export class GetKeyPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetKeyPolicyError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListKeyPoliciesRequestParams = {
    xAmzTarget: XAmzTargetListKeyPolicies;
  };

  export class ListKeyPoliciesError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListKeyPoliciesError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type PutKeyPolicyRequestParams = {
    xAmzTarget: XAmzTargetPutKeyPolicy;
  };

  export class PutKeyPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error503", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutKeyPolicyError> = [
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
