import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectivitySchema, type Connectivity } from "./connectivity.js";

export type XksProxyConfigurationType = {
  /**
   * Indicates whether the external key store proxy uses a public endpoint or an Amazon VPC endpoint
   * service to communicate with KMS.
   */
  connectivity?: Connectivity;
  /**
   * The part of the external key store proxy authentication credential that uniquely identifies the
   * secret access key.
   */
  accessKeyId?: string;
  /**
   * The URI endpoint for the external key store proxy. If the external key store proxy has a public
   * endpoint, it is displayed here. If the external key store proxy uses an Amazon VPC endpoint
   * service name, this field displays the private DNS name associated with the VPC endpoint
   * service.
   */
  uriEndpoint?: string;
  /** The path to the external key store proxy APIs. */
  uriPath?: string;
  /**
   * The Amazon VPC endpoint service used to communicate with the external key store proxy. This
   * field appears only when the external key store proxy uses an Amazon VPC endpoint service to
   * communicate with KMS.
   */
  vpcEndpointServiceName?: string;
  /**
   * The Amazon Web Services account ID that owns the Amazon VPC endpoint service used to
   * communicate with the external key store proxy (XKS). This field appears only when the XKS uses
   * an VPC endpoint service to communicate with KMS.
   */
  vpcEndpointServiceOwner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const xksProxyConfigurationTypeSchema: Schema<XksProxyConfigurationType> =
  s.object<XksProxyConfigurationType>(
    {
      connectivity: s.optional(s.lazy(() => connectivitySchema)),
      accessKeyId: s.optional(s.string()),
      uriEndpoint: s.optional(s.string()),
      uriPath: s.optional(s.string()),
      vpcEndpointServiceName: s.optional(s.string()),
      vpcEndpointServiceOwner: s.optional(s.string()),
      _keysMap: {
        connectivity: "Connectivity",
        accessKeyId: "AccessKeyId",
        uriEndpoint: "UriEndpoint",
        uriPath: "UriPath",
        vpcEndpointServiceName: "VpcEndpointServiceName",
        vpcEndpointServiceOwner: "VpcEndpointServiceOwner",
      },
    },
    { additionalProperties: s.json() },
  );
