import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes the connection error. This field appears in the response only when the ConnectionState
 * is FAILED. Many failures can be resolved by updating the properties of the custom key store. To
 * update a custom key store, disconnect it (DisconnectCustomKeyStore), correct the errors
 * (UpdateCustomKeyStore), and try to connect again (ConnectCustomKeyStore). For additional help
 * resolving these errors, see How to Fix a Connection Failure in Key Management Service Developer
 * Guide. All custom key stores: INTERNAL_ERROR — KMS could not complete the request due to an
 * internal error. Retry the request. Fo
 */
export const ConnectionErrorCode = {
  InvalidCredentials: "INVALID_CREDENTIALS",
  ClusterNotFound: "CLUSTER_NOT_FOUND",
  NetworkErrors: "NETWORK_ERRORS",
  InternalError: "INTERNAL_ERROR",
  InsufficientCloudhsmHsms: "INSUFFICIENT_CLOUDHSM_HSMS",
  UserLockedOut: "USER_LOCKED_OUT",
  UserNotFound: "USER_NOT_FOUND",
  UserLoggedIn: "USER_LOGGED_IN",
  SubnetNotFound: "SUBNET_NOT_FOUND",
  InsufficientFreeAddressesInSubnet: "INSUFFICIENT_FREE_ADDRESSES_IN_SUBNET",
  XksProxyAccessDenied: "XKS_PROXY_ACCESS_DENIED",
  XksProxyNotReachable: "XKS_PROXY_NOT_REACHABLE",
  XksVpcEndpointServiceNotFound: "XKS_VPC_ENDPOINT_SERVICE_NOT_FOUND",
  XksProxyInvalidResponse: "XKS_PROXY_INVALID_RESPONSE",
  XksProxyInvalidConfiguration: "XKS_PROXY_INVALID_CONFIGURATION",
  XksVpcEndpointServiceInvalidConfiguration: "XKS_VPC_ENDPOINT_SERVICE_INVALID_CONFIGURATION",
  XksProxyTimedOut: "XKS_PROXY_TIMED_OUT",
  XksProxyInvalidTlsConfiguration: "XKS_PROXY_INVALID_TLS_CONFIGURATION",
} as const;
export type ConnectionErrorCode =
  | (typeof ConnectionErrorCode)[keyof typeof ConnectionErrorCode]
  | (string & {});

export const connectionErrorCodeSchema: EnumSchema<ConnectionErrorCode> =
  s.enumOf<ConnectionErrorCode>(ConnectionErrorCode);
