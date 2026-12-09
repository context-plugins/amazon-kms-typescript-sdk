import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the external key store proxy uses a public endpoint or an Amazon VPC endpoint
 * service to communicate with KMS.
 */
export const Connectivity = {
  PublicEndpoint: "PUBLIC_ENDPOINT",
  VpcEndpointService: "VPC_ENDPOINT_SERVICE",
} as const;
export type Connectivity = (typeof Connectivity)[keyof typeof Connectivity] | (string & {});

export const connectivitySchema: EnumSchema<Connectivity> = s.enumOf<Connectivity>(Connectivity);
