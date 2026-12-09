import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionErrorCodeSchema, type ConnectionErrorCode } from "./connection-error-code.js";
import { connectionStateSchema, type ConnectionState } from "./connection-state.js";
import {
  customKeyStoreTypeCustomKeyStoresListEntrySchema,
  type CustomKeyStoreTypeCustomKeyStoresListEntry,
} from "./custom-key-store-type-custom-key-stores-list-entry.js";
import {
  xksProxyConfigurationTypeSchema,
  type XksProxyConfigurationType,
} from "./xks-proxy-configuration-type.js";

export type CustomKeyStoresListEntry = {
  /** A unique identifier for the custom key store. */
  customKeyStoreId?: string;
  /** The user-specified friendly name for the custom key store. */
  customKeyStoreName?: string;
  /**
   * A unique identifier for the CloudHSM cluster that is associated with an CloudHSM key store.
   * This field appears only when the CustomKeyStoreType is AWS_CLOUDHSM.
   */
  cloudHsmClusterId?: string;
  /**
   * The trust anchor certificate of the CloudHSM cluster associated with an CloudHSM key store.
   * When you initialize the cluster, you create this certificate and save it in the customerCA.crt
   * file. This field appears only when the CustomKeyStoreType is AWS_CLOUDHSM.
   */
  trustAnchorCertificate?: string;
  /**
   * Indicates whether the custom key store is connected to its backing key store. For an CloudHSM
   * key store, the ConnectionState indicates whether it is connected to its CloudHSM cluster. For
   * an external key store, the ConnectionState indicates whether it is connected to the external
   * key store proxy that communicates with your external key manager. You can create and use KMS
   * keys in your custom key stores only when its ConnectionState is CONNECTED. The ConnectionState
   * value is DISCONNECTED only if the key store has never been connected or you use the
   * DisconnectCustomKeyStore operation to disconnec
   */
  connectionState?: ConnectionState;
  /**
   * Describes the connection error. This field appears in the response only when the
   * ConnectionState is FAILED. Many failures can be resolved by updating the properties of the
   * custom key store. To update a custom key store, disconnect it (DisconnectCustomKeyStore),
   * correct the errors (UpdateCustomKeyStore), and try to connect again (ConnectCustomKeyStore).
   * For additional help resolving these errors, see How to Fix a Connection Failure in Key
   * Management Service Developer Guide. All custom key stores: INTERNAL_ERROR — KMS could not
   * complete the request due to an internal error. Retry the request. Fo
   */
  connectionErrorCode?: ConnectionErrorCode;
  /** The date and time when the custom key store was created. */
  creationDate?: Date;
  /**
   * Indicates the type of the custom key store. AWS_CLOUDHSM indicates a custom key store backed by
   * an CloudHSM cluster. EXTERNAL_KEY_STORE indicates a custom key store backed by an external key
   * store proxy and external key manager outside of Amazon Web Services.
   */
  customKeyStoreType?: CustomKeyStoreTypeCustomKeyStoresListEntry;
  xksProxyConfiguration?: XksProxyConfigurationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customKeyStoresListEntrySchema: Schema<CustomKeyStoresListEntry> =
  s.object<CustomKeyStoresListEntry>(
    {
      customKeyStoreId: s.optional(s.string()),
      customKeyStoreName: s.optional(s.string()),
      cloudHsmClusterId: s.optional(s.string()),
      trustAnchorCertificate: s.optional(s.string()),
      connectionState: s.optional(s.lazy(() => connectionStateSchema)),
      connectionErrorCode: s.optional(s.lazy(() => connectionErrorCodeSchema)),
      creationDate: s.optional(s.dateTime()),
      customKeyStoreType: s.optional(s.lazy(() => customKeyStoreTypeCustomKeyStoresListEntrySchema)),
      xksProxyConfiguration: s.optional(s.lazy(() => xksProxyConfigurationTypeSchema)),
      _keysMap: {
        customKeyStoreId: "CustomKeyStoreId",
        customKeyStoreName: "CustomKeyStoreName",
        cloudHsmClusterId: "CloudHsmClusterId",
        trustAnchorCertificate: "TrustAnchorCertificate",
        connectionState: "ConnectionState",
        connectionErrorCode: "ConnectionErrorCode",
        creationDate: "CreationDate",
        customKeyStoreType: "CustomKeyStoreType",
        xksProxyConfiguration: "XksProxyConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
