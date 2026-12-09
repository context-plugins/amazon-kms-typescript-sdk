import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { grantConstraintsSchema, type GrantConstraints } from "./grant-constraints.js";
import { operationGrantListEntrySchema, type OperationGrantListEntry } from "./operation-grant-list-entry.js";

export type GrantListEntryAwsKeyManagementServiceOperationsApi = {
  /** The unique identifier for the KMS key to which the grant applies. */
  keyId?: string;
  /** The unique identifier for the grant. */
  grantId?: string;
  /**
   * The friendly name that identifies the grant. If a name was provided in the CreateGrant request,
   * that name is returned. Otherwise this value is null.
   */
  name?: string;
  /** The date and time when the grant was created. */
  creationDate?: Date;
  /**
   * The identity that gets the permissions in the grant. When a grant is created with the
   * GranteePrincipal field, the ListGrants response usually contains the user or role designated as
   * the grantee principal in the grant. However, if the grantee principal is an Amazon Web Services
   * service, the GranteePrincipal field contains an Amazon Web Services service principal, which
   * might correspond to several different grantee principals, such as an IAM user, IAM role, or
   * Amazon Web Services account.
   */
  granteePrincipal?: string;
  /** The principal that can retire the grant. */
  retiringPrincipal?: string;
  /** The Amazon Web Services account under which the grant was issued. */
  issuingAccount?: string;
  /** The list of operations permitted by the grant. */
  operations?: OperationGrantListEntry[];
  constraints?: GrantConstraints;
  /** The Amazon Web Services service principal that gets the permissions in the grant. */
  granteeServicePrincipal?: string;
  /** The Amazon Web Services service principal that can retire the grant. */
  retiringServicePrincipal?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const grantListEntryAwsKeyManagementServiceOperationsApiSchema: Schema<GrantListEntryAwsKeyManagementServiceOperationsApi> =
  s.object<GrantListEntryAwsKeyManagementServiceOperationsApi>(
    {
      keyId: s.optional(s.string()),
      grantId: s.optional(s.string()),
      name: s.optional(s.string()),
      creationDate: s.optional(s.dateTime()),
      granteePrincipal: s.optional(s.string()),
      retiringPrincipal: s.optional(s.string()),
      issuingAccount: s.optional(s.string()),
      operations: s.optional(s.array(s.lazy(() => operationGrantListEntrySchema))),
      constraints: s.optional(s.lazy(() => grantConstraintsSchema)),
      granteeServicePrincipal: s.optional(s.string()),
      retiringServicePrincipal: s.optional(s.string()),
      _keysMap: {
        keyId: "KeyId",
        grantId: "GrantId",
        name: "Name",
        creationDate: "CreationDate",
        granteePrincipal: "GranteePrincipal",
        retiringPrincipal: "RetiringPrincipal",
        issuingAccount: "IssuingAccount",
        operations: "Operations",
        constraints: "Constraints",
        granteeServicePrincipal: "GranteeServicePrincipal",
        retiringServicePrincipal: "RetiringServicePrincipal",
      },
    },
    { additionalProperties: s.json() },
  );
