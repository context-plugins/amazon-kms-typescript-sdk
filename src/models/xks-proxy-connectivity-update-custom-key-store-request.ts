import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Changes the connectivity setting for the external key store. To indicate that the external key
 * store proxy uses a Amazon VPC endpoint service to communicate with KMS, specify
 * VPC_ENDPOINT_SERVICE. Otherwise, specify PUBLIC_ENDPOINT. If you change the XksProxyConnectivity
 * to VPC_ENDPOINT_SERVICE, you must also change the XksProxyUriEndpoint and add an
 * XksProxyVpcEndpointServiceName value. If you change the XksProxyConnectivity to PUBLIC_ENDPOINT,
 * you must also change the XksProxyUriEndpoint and specify a null or empty string for the
 * XksProxyVpcEndpointServiceName value. To change this value, th
 */
export const XksProxyConnectivityUpdateCustomKeyStoreRequest = {
  PublicEndpoint: "PUBLIC_ENDPOINT",
  VpcEndpointService: "VPC_ENDPOINT_SERVICE",
} as const;
export type XksProxyConnectivityUpdateCustomKeyStoreRequest =
  | (typeof XksProxyConnectivityUpdateCustomKeyStoreRequest)[keyof typeof XksProxyConnectivityUpdateCustomKeyStoreRequest]
  | (string & {});

export const xksProxyConnectivityUpdateCustomKeyStoreRequestSchema: EnumSchema<XksProxyConnectivityUpdateCustomKeyStoreRequest> =
  s.enumOf<XksProxyConnectivityUpdateCustomKeyStoreRequest>(XksProxyConnectivityUpdateCustomKeyStoreRequest);
