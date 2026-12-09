import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customKeyStoreTypeSchema, type CustomKeyStoreType } from "./custom-key-store-type.js";
import {
  xksProxyAuthenticationCredentialTypeSchema,
  type XksProxyAuthenticationCredentialType,
} from "./xks-proxy-authentication-credential-type.js";
import { xksProxyConnectivitySchema, type XksProxyConnectivity } from "./xks-proxy-connectivity.js";

export type CreateCustomKeyStoreRequest = {
  /**
   * Specifies a friendly name for the custom key store. The name must be unique in your Amazon Web
   * Services account and Region. This parameter is required for all custom key stores. Do not
   * include confidential or sensitive information in this field. This field may be displayed in
   * plaintext in CloudTrail logs and other output.
   */
  customKeyStoreName: string;
  /**
   * Identifies the CloudHSM cluster for an CloudHSM key store. This parameter is required for
   * custom key stores with CustomKeyStoreType of AWS_CLOUDHSM. Enter the cluster ID of any active
   * CloudHSM cluster that is not already associated with a custom key store. To find the cluster
   * ID, use the DescribeClusters operation.
   */
  cloudHsmClusterId?: string;
  /**
   * Specifies the certificate for an CloudHSM key store. This parameter is required for custom key
   * stores with a CustomKeyStoreType of AWS_CLOUDHSM. Enter the content of the trust anchor
   * certificate for the CloudHSM cluster. This is the content of the customerCA.crt file that you
   * created when you initialized the cluster.
   */
  trustAnchorCertificate?: string;
  /**
   * Specifies the kmsuser password for an CloudHSM key store. This parameter is required for custom
   * key stores with a CustomKeyStoreType of AWS_CLOUDHSM. Enter the password of the kmsuser crypto
   * user (CU) account in the specified CloudHSM cluster. KMS logs into the cluster as this user to
   * manage key material on your behalf. The password must be a string of 7 to 32 characters. Its
   * value is case sensitive. This parameter tells KMS the kmsuser account password; it does not
   * change the password in the CloudHSM cluster.
   */
  keyStorePassword?: string;
  /**
   * Specifies the type of custom key store. The default value is AWS_CLOUDHSM. For a custom key
   * store backed by an CloudHSM cluster, omit the parameter or enter AWS_CLOUDHSM. For a custom key
   * store backed by an external key manager outside of Amazon Web Services, enter
   * EXTERNAL_KEY_STORE. You cannot change this property after the key store is created.
   */
  customKeyStoreType?: CustomKeyStoreType;
  /**
   * Specifies the endpoint that KMS uses to send requests to the external key store proxy (XKS
   * proxy). This parameter is required for custom key stores with a CustomKeyStoreType of
   * EXTERNAL_KEY_STORE. The protocol must be HTTPS. KMS communicates on port 443. Do not specify
   * the port in the XksProxyUriEndpoint value. For external key stores with XksProxyConnectivity
   * value of VPC_ENDPOINT_SERVICE, specify https:// followed by the private DNS name of the VPC
   * endpoint service. For external key stores with PUBLIC_ENDPOINT connectivity, this endpoint must
   * be reachable before you create the custom key sto
   */
  xksProxyUriEndpoint?: string;
  /**
   * Specifies the base path to the proxy APIs for this external key store. To find this value, see
   * the documentation for your external key store proxy. This parameter is required for all custom
   * key stores with a CustomKeyStoreType of EXTERNAL_KEY_STORE. The value must start with / and
   * must end with /kms/xks/v1 where v1 represents the version of the KMS external key store proxy
   * API. This path can include an optional prefix between the required elements such as
   * /prefix/kms/xks/v1. Uniqueness requirements: The combined XksProxyUriEndpoint and
   * XksProxyUriPath values must be unique in the Amazon Web Se
   */
  xksProxyUriPath?: string;
  /**
   * Specifies the name of the Amazon VPC endpoint service for interface endpoints that is used to
   * communicate with your external key store proxy (XKS proxy). This parameter is required when the
   * value of CustomKeyStoreType is EXTERNAL_KEY_STORE and the value of XksProxyConnectivity is
   * VPC_ENDPOINT_SERVICE. The Amazon VPC endpoint service must fulfill all requirements for use
   * with an external key store. Uniqueness requirements: External key stores with
   * VPC_ENDPOINT_SERVICE connectivity can share an Amazon VPC, but each external key store must
   * have its own VPC endpoint service and private DNS name.
   */
  xksProxyVpcEndpointServiceName?: string;
  /**
   * Specifies the Amazon Web Services account ID that owns the Amazon VPC service endpoint for the
   * interface that is used to communicate with your external key store proxy (XKS proxy). This
   * parameter is optional. If not provided, the Amazon Web Services account ID calling the action
   * will be used.
   */
  xksProxyVpcEndpointServiceOwner?: string;
  xksProxyAuthenticationCredential?: XksProxyAuthenticationCredentialType;
  /**
   * Indicates how KMS communicates with the external key store proxy. This parameter is required
   * for custom key stores with a CustomKeyStoreType of EXTERNAL_KEY_STORE. If the external key
   * store proxy uses a public endpoint, specify PUBLIC_ENDPOINT. If the external key store proxy
   * uses a Amazon VPC endpoint service for communication with KMS, specify VPC_ENDPOINT_SERVICE.
   * For help making this choice, see Choosing a connectivity option in the Key Management Service
   * Developer Guide. An Amazon VPC endpoint service keeps your communication with KMS in a private
   * address space entirely within Amazon Web
   */
  xksProxyConnectivity?: XksProxyConnectivity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCustomKeyStoreRequestSchema: Schema<CreateCustomKeyStoreRequest> =
  s.object<CreateCustomKeyStoreRequest>(
    {
      customKeyStoreName: s.string(),
      cloudHsmClusterId: s.optional(s.string()),
      trustAnchorCertificate: s.optional(s.string()),
      keyStorePassword: s.optional(s.string()),
      customKeyStoreType: s.optional(s.lazy(() => customKeyStoreTypeSchema)),
      xksProxyUriEndpoint: s.optional(s.string()),
      xksProxyUriPath: s.optional(s.string()),
      xksProxyVpcEndpointServiceName: s.optional(s.string()),
      xksProxyVpcEndpointServiceOwner: s.optional(s.string()),
      xksProxyAuthenticationCredential: s.optional(s.lazy(() => xksProxyAuthenticationCredentialTypeSchema)),
      xksProxyConnectivity: s.optional(s.lazy(() => xksProxyConnectivitySchema)),
      _keysMap: {
        customKeyStoreName: "CustomKeyStoreName",
        cloudHsmClusterId: "CloudHsmClusterId",
        trustAnchorCertificate: "TrustAnchorCertificate",
        keyStorePassword: "KeyStorePassword",
        customKeyStoreType: "CustomKeyStoreType",
        xksProxyUriEndpoint: "XksProxyUriEndpoint",
        xksProxyUriPath: "XksProxyUriPath",
        xksProxyVpcEndpointServiceName: "XksProxyVpcEndpointServiceName",
        xksProxyVpcEndpointServiceOwner: "XksProxyVpcEndpointServiceOwner",
        xksProxyAuthenticationCredential: "XksProxyAuthenticationCredential",
        xksProxyConnectivity: "XksProxyConnectivity",
      },
    },
    { additionalProperties: s.json() },
  );
