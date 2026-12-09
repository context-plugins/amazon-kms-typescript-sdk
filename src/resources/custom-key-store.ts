import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsKeyManagementServiceCustomKeyStoreApiSchema,
  type XAmzTargetAwsKeyManagementServiceCustomKeyStoreApi,
} from "../models/xamz-target-aws-key-management-service-custom-key-store-api.js";
import {
  xAmzTargetCreateCustomKeyStoreSchema,
  type XAmzTargetCreateCustomKeyStore,
} from "../models/xamz-target-create-custom-key-store.js";
import {
  xAmzTargetDeleteCustomKeyStoreSchema,
  type XAmzTargetDeleteCustomKeyStore,
} from "../models/xamz-target-delete-custom-key-store.js";
import {
  xAmzTargetDescribeCustomKeyStoresSchema,
  type XAmzTargetDescribeCustomKeyStores,
} from "../models/xamz-target-describe-custom-key-stores.js";
import {
  xAmzTargetDisconnectCustomKeyStoreSchema,
  type XAmzTargetDisconnectCustomKeyStore,
} from "../models/xamz-target-disconnect-custom-key-store.js";
import {
  xAmzTargetUpdateCustomKeyStoreSchema,
  type XAmzTargetUpdateCustomKeyStore,
} from "../models/xamz-target-update-custom-key-store.js";
import type { Servers } from "../servers.js";

export class CustomKeyStore {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Connect Custom Key Store
   *
   * @remarks
   * Connects or reconnects a custom key store to its backing key store. For an CloudHSM key store,
   * ConnectCustomKeyStore connects the key store to its associated CloudHSM cluster. For an
   * external key store, ConnectCustomKeyStore connects the key store to the external key store
   * proxy that communicates with your external key manager. The custom key store must be connected
   * before you can create KMS keys in the key store or use the KMS keys it contains. You can
   * disconnect and reconnect a custom key store at any time. The connection process for a custom
   * key store can take an extended amount of time to complete. This operation starts the connection
   * process, but it does not wait for it to complete. When it succeeds, this operation quickly
   * returns an HTTP 200 response and a JSON object with no properties. However, this response does
   * not indicate that the custom key store is connected. To get the connection state of the custom
   * key store, use the DescribeCustomKeyStores operation. This operation is part of the custom key
   * stores feature in KMS, which combines the convenience and extensive integration of KMS with the
   * isolation and control of a key store that you own and manage. The ConnectCustomKe
   *
   * @returns Success
   *
   * @throws {@link CustomKeyStore.ConnectCustomKeyStoreError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  connectCustomKeyStore(
    request: CustomKeyStore.ConnectCustomKeyStoreRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CustomKeyStore.ConnectCustomKeyStoreError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ConnectCustomKeyStore"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsKeyManagementServiceCustomKeyStoreApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CustomKeyStore.ConnectCustomKeyStoreError,
      },
      options,
    );
  }

  /**
   * Create Custom Key Store
   *
   * @remarks
   * Creates a custom key store backed by a key store that you own and manage. When you use a KMS
   * key in a custom key store for a cryptographic operation, the cryptographic operation is
   * actually performed in your key store using your keys. KMS supports CloudHSM key stores backed
   * by an CloudHSM cluster and external key stores backed by an external key store proxy and
   * external key manager outside of Amazon Web Services. This operation is part of the custom key
   * stores feature in KMS, which combines the convenience and extensive integration of KMS with the
   * isolation and control of a key store that you own and manage. Before you create the custom key
   * store, the required elements must be in place and operational. We recommend that you use the
   * test tools that KMS provides to verify the configuration your external key store proxy. For
   * details about the required elements and verification tests, see Assemble the prerequisites (for
   * CloudHSM key stores) or Assemble the prerequisites (for external key stores) in the Key
   * Management Service Developer Guide. To create a custom key store, use the following parameters.
   * To create an CloudHSM key store, specify the CustomKeyStoreName, CloudHsmClusterId, Ke
   *
   * @returns Success
   *
   * @throws {@link CustomKeyStore.CreateCustomKeyStoreError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCustomKeyStore(
    request: CustomKeyStore.CreateCustomKeyStoreRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CustomKeyStore.CreateCustomKeyStoreError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateCustomKeyStore"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateCustomKeyStoreSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CustomKeyStore.CreateCustomKeyStoreError,
      },
      options,
    );
  }

  /**
   * Delete Custom Key Store
   *
   * @remarks
   * Deletes a custom key store. This operation does not affect any backing elements of the custom
   * key store. It does not delete the CloudHSM cluster that is associated with an CloudHSM key
   * store, or affect any users or keys in the cluster. For an external key store, it does not
   * affect the external key store proxy, external key manager, or any external keys. This operation
   * is part of the custom key stores feature in KMS, which combines the convenience and extensive
   * integration of KMS with the isolation and control of a key store that you own and manage. The
   * custom key store that you delete cannot contain any KMS keys. Before deleting the key store,
   * verify that you will never need to use any of the KMS keys in the key store for any
   * cryptographic operations. Then, use ScheduleKeyDeletion to delete the KMS keys from the key
   * store. After the required waiting period expires and all KMS keys are deleted from the custom
   * key store, use DisconnectCustomKeyStore to disconnect the key store from KMS. Then, you can
   * delete the custom key store. For keys in an CloudHSM key store, the ScheduleKeyDeletion
   * operation makes a best effort to delete the key material from the associated cluster. However,
   * you
   *
   * @returns Success
   *
   * @throws {@link CustomKeyStore.DeleteCustomKeyStoreError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCustomKeyStore(
    request: CustomKeyStore.DeleteCustomKeyStoreRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CustomKeyStore.DeleteCustomKeyStoreError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteCustomKeyStore"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteCustomKeyStoreSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CustomKeyStore.DeleteCustomKeyStoreError,
      },
      options,
    );
  }

  /**
   * Describe Custom Key Stores
   *
   * @remarks
   * Gets information about custom key stores in the account and Region. This operation is part of
   * the custom key stores feature in KMS, which combines the convenience and extensive integration
   * of KMS with the isolation and control of a key store that you own and manage. By default, this
   * operation returns information about all custom key stores in the account and Region. To get
   * only information about a particular custom key store, use either the CustomKeyStoreName or
   * CustomKeyStoreId parameter (but not both). To determine whether the custom key store is
   * connected to its CloudHSM cluster or external key store proxy, use the ConnectionState element
   * in the response. If an attempt to connect the custom key store failed, the ConnectionState
   * value is FAILED and the ConnectionErrorCode element in the response indicates the cause of the
   * failure. For help interpreting the ConnectionErrorCode, see CustomKeyStoresListEntry. Custom
   * key stores have a DISCONNECTED connection state if the key store has never been connected or
   * you used the DisconnectCustomKeyStore operation to disconnect it. Otherwise, the connection
   * state is CONNECTED. If your custom key store connection state is CONNECTED but you are
   *
   * @returns Success
   *
   * @throws {@link CustomKeyStore.DescribeCustomKeyStoresError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCustomKeyStores(
    request: CustomKeyStore.DescribeCustomKeyStoresRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CustomKeyStore.DescribeCustomKeyStoresError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeCustomKeyStores"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeCustomKeyStoresSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CustomKeyStore.DescribeCustomKeyStoresError,
      },
      options,
    );
  }

  /**
   * Disconnect Custom Key Store
   *
   * @remarks
   * Disconnects the custom key store from its backing key store. This operation disconnects an
   * CloudHSM key store from its associated CloudHSM cluster or disconnects an external key store
   * from the external key store proxy that communicates with your external key manager. This
   * operation is part of the custom key stores feature in KMS, which combines the convenience and
   * extensive integration of KMS with the isolation and control of a key store that you own and
   * manage. While a custom key store is disconnected, you can manage the custom key store and its
   * KMS keys, but you cannot create or use its KMS keys. You can reconnect the custom key store at
   * any time. While a custom key store is disconnected, all attempts to create KMS keys in the
   * custom key store or to use existing KMS keys in cryptographic operations will fail. This action
   * can prevent users from storing and accessing sensitive data. When you disconnect a custom key
   * store, its ConnectionState changes to Disconnected. To find the connection state of a custom
   * key store, use the DescribeCustomKeyStores operation. To reconnect a custom key store, use the
   * ConnectCustomKeyStore operation. If the operation succeeds, it returns a JSON objec
   *
   * @returns Success
   *
   * @throws {@link CustomKeyStore.DisconnectCustomKeyStoreError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disconnectCustomKeyStore(
    request: CustomKeyStore.DisconnectCustomKeyStoreRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CustomKeyStore.DisconnectCustomKeyStoreError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisconnectCustomKeyStore"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDisconnectCustomKeyStoreSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CustomKeyStore.DisconnectCustomKeyStoreError,
      },
      options,
    );
  }

  /**
   * Update Custom Key Store
   *
   * @remarks
   * Changes the properties of a custom key store. You can use this operation to change the
   * properties of an CloudHSM key store or an external key store. Use the required CustomKeyStoreId
   * parameter to identify the custom key store. Use the remaining optional parameters to change its
   * properties. This operation does not return any property values. To verify the updated property
   * values, use the DescribeCustomKeyStores operation. This operation is part of the custom key
   * stores feature in KMS, which combines the convenience and extensive integration of KMS with the
   * isolation and control of a key store that you own and manage. When updating the properties of
   * an external key store, verify that the updated settings connect your key store, via the
   * external key store proxy, to the same external key manager as the previous settings, or to a
   * backup or snapshot of the external key manager with the same cryptographic keys. If the updated
   * connection settings fail, you can fix them and retry, although an extended delay might disrupt
   * Amazon Web Services services. However, if KMS permanently loses its access to cryptographic
   * keys, ciphertext encrypted under those keys is unrecoverable. For external key s
   *
   * @returns Success
   *
   * @throws {@link CustomKeyStore.UpdateCustomKeyStoreError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCustomKeyStore(
    request: CustomKeyStore.UpdateCustomKeyStoreRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CustomKeyStore.UpdateCustomKeyStoreError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateCustomKeyStore"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateCustomKeyStoreSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CustomKeyStore.UpdateCustomKeyStoreError,
      },
      options,
    );
  }
}

export namespace CustomKeyStore {
  export type ConnectCustomKeyStoreRequestParams = {
    xAmzTarget: XAmzTargetAwsKeyManagementServiceCustomKeyStoreApi;
  };

  export class ConnectCustomKeyStoreError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ConnectCustomKeyStoreError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateCustomKeyStoreRequestParams = {
    xAmzTarget: XAmzTargetCreateCustomKeyStore;
  };

  export class CreateCustomKeyStoreError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateCustomKeyStoreError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteCustomKeyStoreRequestParams = {
    xAmzTarget: XAmzTargetDeleteCustomKeyStore;
  };

  export class DeleteCustomKeyStoreError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCustomKeyStoreError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeCustomKeyStoresRequestParams = {
    xAmzTarget: XAmzTargetDescribeCustomKeyStores;
  };

  export class DescribeCustomKeyStoresError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCustomKeyStoresError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DisconnectCustomKeyStoreRequestParams = {
    xAmzTarget: XAmzTargetDisconnectCustomKeyStore;
  };

  export class DisconnectCustomKeyStoreError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisconnectCustomKeyStoreError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateCustomKeyStoreRequestParams = {
    xAmzTarget: XAmzTargetUpdateCustomKeyStore;
  };

  export class UpdateCustomKeyStoreError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCustomKeyStoreError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
