import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates how KMS communicates with the external key store proxy. This parameter is required for
 * custom key stores with a CustomKeyStoreType of EXTERNAL_KEY_STORE. If the external key store
 * proxy uses a public endpoint, specify PUBLIC_ENDPOINT. If the external key store proxy uses a
 * Amazon VPC endpoint service for communication with KMS, specify VPC_ENDPOINT_SERVICE. For help
 * making this choice, see Choosing a connectivity option in the Key Management Service Developer
 * Guide. An Amazon VPC endpoint service keeps your communication with KMS in a private address
 * space entirely within Amazon Web
 */
export const XksProxyConnectivity = {
  PublicEndpoint: "PUBLIC_ENDPOINT",
  VpcEndpointService: "VPC_ENDPOINT_SERVICE",
} as const;
export type XksProxyConnectivity =
  | (typeof XksProxyConnectivity)[keyof typeof XksProxyConnectivity]
  | (string & {});

export const xksProxyConnectivitySchema: EnumSchema<XksProxyConnectivity> =
  s.enumOf<XksProxyConnectivity>(XksProxyConnectivity);
