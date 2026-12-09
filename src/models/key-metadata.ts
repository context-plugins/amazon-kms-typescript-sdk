import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customerMasterKeySpecKeyMetadataSchema,
  type CustomerMasterKeySpecKeyMetadata,
} from "./customer-master-key-spec-key-metadata.js";
import {
  encapsulationAlgorithmAwsKeyManagementServiceKeysApiSchema,
  type EncapsulationAlgorithmAwsKeyManagementServiceKeysApi,
} from "./encapsulation-algorithm-aws-key-management-service-keys-api.js";
import {
  encryptionAlgorithmAwsKeyManagementServiceKeysApiSchema,
  type EncryptionAlgorithmAwsKeyManagementServiceKeysApi,
} from "./encryption-algorithm-aws-key-management-service-keys-api.js";
import {
  expirationModelAwsKeyManagementServiceKeysApiSchema,
  type ExpirationModelAwsKeyManagementServiceKeysApi,
} from "./expiration-model-aws-key-management-service-keys-api.js";
import {
  keyAgreementAlgorithmAwsKeyManagementServiceKeysApiSchema,
  type KeyAgreementAlgorithmAwsKeyManagementServiceKeysApi,
} from "./key-agreement-algorithm-aws-key-management-service-keys-api.js";
import { keyManagerSchema, type KeyManager } from "./key-manager.js";
import { keySpecKeyMetadataSchema, type KeySpecKeyMetadata } from "./key-spec-key-metadata.js";
import { keyStateSchema, type KeyState } from "./key-state.js";
import { keyUsageKeyMetadataSchema, type KeyUsageKeyMetadata } from "./key-usage-key-metadata.js";
import {
  macAlgorithmAwsKeyManagementServiceKeysApiSchema,
  type MacAlgorithmAwsKeyManagementServiceKeysApi,
} from "./mac-algorithm-aws-key-management-service-keys-api.js";
import {
  multiRegionConfigurationSchema,
  type MultiRegionConfiguration,
} from "./multi-region-configuration.js";
import { originKeyMetadataSchema, type OriginKeyMetadata } from "./origin-key-metadata.js";
import {
  signingAlgorithmAwsKeyManagementServiceKeysApiSchema,
  type SigningAlgorithmAwsKeyManagementServiceKeysApi,
} from "./signing-algorithm-aws-key-management-service-keys-api.js";
import { xksKeyConfigurationTypeSchema, type XksKeyConfigurationType } from "./xks-key-configuration-type.js";

export type KeyMetadata = {
  /** The twelve-digit account ID of the Amazon Web Services account that owns the KMS key. */
  awsAccountId?: string;
  /** The globally unique identifier for the KMS key. */
  keyId: string;
  /**
   * The Amazon Resource Name (ARN) of the KMS key. For examples, see Key Management Service (KMS)
   * in the Example ARNs section of the Amazon Web Services General Reference.
   */
  arn?: string;
  /** The date and time when the KMS key was created. */
  creationDate?: Date;
  /**
   * Specifies whether the KMS key is enabled. When KeyState is Enabled this value is true,
   * otherwise it is false.
   */
  enabled?: boolean;
  /** The description of the KMS key. */
  description?: string;
  /** The cryptographic operations for which you can use the KMS key. */
  keyUsage?: KeyUsageKeyMetadata;
  /**
   * The current status of the KMS key. For more information about how key state affects the use of
   * a KMS key, see Key states of KMS keys in the Key Management Service Developer Guide.
   */
  keyState?: KeyState;
  /**
   * The date and time after which KMS deletes this KMS key. This value is present only when the KMS
   * key is scheduled for deletion, that is, when its KeyState is PendingDeletion. When the primary
   * key in a multi-Region key is scheduled for deletion but still has replica keys, its key state
   * is PendingReplicaDeletion and the length of its waiting period is displayed in the
   * PendingDeletionWindowInDays field.
   */
  deletionDate?: Date;
  /**
   * The earliest time at which any imported key material permanently associated with this KMS key
   * expires. When a key material expires, KMS deletes the key material and the KMS key becomes
   * unusable. This value is present only for KMS keys whose Origin is EXTERNAL and the
   * ExpirationModel is KEY_MATERIAL_EXPIRES, otherwise this value is omitted.
   */
  validTo?: Date;
  /**
   * The source of the key material for the KMS key. When this value is AWS_KMS, KMS created the key
   * material. When this value is EXTERNAL, the key material was imported or the KMS key doesn't
   * have any key material. When this value is AWS_CLOUDHSM, the key material was created in the
   * CloudHSM cluster associated with a custom key store.
   */
  origin?: OriginKeyMetadata;
  /**
   * A unique identifier for the custom key store that contains the KMS key. This field is present
   * only when the KMS key is created in a custom key store.
   */
  customKeyStoreId?: string;
  /**
   * The cluster ID of the CloudHSM cluster that contains the key material for the KMS key. When you
   * create a KMS key in an CloudHSM custom key store, KMS creates the key material for the KMS key
   * in the associated CloudHSM cluster. This field is present only when the KMS key is created in
   * an CloudHSM key store.
   */
  cloudHsmClusterId?: string;
  /**
   * Specifies whether the KMS key's key material expires. This value is present only when Origin is
   * EXTERNAL, otherwise this value is omitted.
   */
  expirationModel?: ExpirationModelAwsKeyManagementServiceKeysApi;
  /**
   * The manager of the KMS key. KMS keys in your Amazon Web Services account are either customer
   * managed or Amazon Web Services managed. For more information about the difference, see KMS keys
   * in the Key Management Service Developer Guide.
   */
  keyManager?: KeyManager;
  /**
   * Instead, use the KeySpec field. The KeySpec and CustomerMasterKeySpec fields have the same
   * value. We recommend that you use the KeySpec field in your code. However, to avoid breaking
   * changes, KMS supports both fields.
   */
  customerMasterKeySpec?: CustomerMasterKeySpecKeyMetadata;
  /** Describes the type of key material in the KMS key. */
  keySpec?: KeySpecKeyMetadata;
  /**
   * The encryption algorithms that the KMS key supports. You cannot use the KMS key with other
   * encryption algorithms within KMS. This value is present only when the KeyUsage of the KMS key
   * is ENCRYPT_DECRYPT.
   */
  encryptionAlgorithms?: EncryptionAlgorithmAwsKeyManagementServiceKeysApi[];
  /**
   * The signing algorithms that the KMS key supports. You cannot use the KMS key with other signing
   * algorithms within KMS. This field appears only when the KeyUsage of the KMS key is SIGN_VERIFY.
   */
  signingAlgorithms?: SigningAlgorithmAwsKeyManagementServiceKeysApi[];
  /** The key agreement algorithm used to derive a shared secret. */
  keyAgreementAlgorithms?: KeyAgreementAlgorithmAwsKeyManagementServiceKeysApi[];
  /**
   * The key encapsulation algorithm that the KMS key supports. This field appears only for KMS keys
   * with a KeyUsage value of ENCAPSULATE_DECAPSULATE.
   */
  encapsulationAlgorithms?: EncapsulationAlgorithmAwsKeyManagementServiceKeysApi[];
  /**
   * Indicates whether the KMS key is a multi-Region (True) or regional (False) key. This value is
   * True for multi-Region primary and replica keys and False for regional KMS keys. For more
   * information about multi-Region keys, see Multi-Region keys in KMS in the Key Management Service
   * Developer Guide.
   */
  multiRegion?: boolean;
  multiRegionConfiguration?: MultiRegionConfiguration;
  /**
   * The waiting period before the primary key in a multi-Region key is deleted. This waiting period
   * begins when the last of its replica keys is deleted. This value is present only when the
   * KeyState of the KMS key is PendingReplicaDeletion. That indicates that the KMS key is the
   * primary key in a multi-Region key, it is scheduled for deletion, and it still has existing
   * replica keys. When a single-Region KMS key or a multi-Region replica key is scheduled for
   * deletion, its deletion date is displayed in the DeletionDate field. However, when the primary
   * key in a multi-Region key is scheduled for deletio
   */
  pendingDeletionWindowInDays?: number;
  /**
   * The message authentication code (MAC) algorithm that the HMAC KMS key supports. This value is
   * present only when the KeyUsage of the KMS key is GENERATE_VERIFY_MAC.
   */
  macAlgorithms?: MacAlgorithmAwsKeyManagementServiceKeysApi[];
  xksKeyConfiguration?: XksKeyConfigurationType;
  /**
   * Identifies the current key material. This value is present for symmetric encryption keys with
   * AWS_KMS or EXTERNAL origin. These KMS keys support automatic or on-demand key rotation and can
   * have multiple key materials associated with them. KMS uses the current key material for both
   * encryption and decryption, and the non-current key material for decryption operations only.
   */
  currentKeyMaterialId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyMetadataSchema: Schema<KeyMetadata> = s.object<KeyMetadata>(
  {
    awsAccountId: s.optional(s.string()),
    keyId: s.string(),
    arn: s.optional(s.string()),
    creationDate: s.optional(s.dateTime()),
    enabled: s.optional(s.boolean()),
    description: s.optional(s.string()),
    keyUsage: s.optional(s.lazy(() => keyUsageKeyMetadataSchema)),
    keyState: s.optional(s.lazy(() => keyStateSchema)),
    deletionDate: s.optional(s.dateTime()),
    validTo: s.optional(s.dateTime()),
    origin: s.optional(s.lazy(() => originKeyMetadataSchema)),
    customKeyStoreId: s.optional(s.string()),
    cloudHsmClusterId: s.optional(s.string()),
    expirationModel: s.optional(s.lazy(() => expirationModelAwsKeyManagementServiceKeysApiSchema)),
    keyManager: s.optional(s.lazy(() => keyManagerSchema)),
    customerMasterKeySpec: s.optional(s.lazy(() => customerMasterKeySpecKeyMetadataSchema)),
    keySpec: s.optional(s.lazy(() => keySpecKeyMetadataSchema)),
    encryptionAlgorithms: s.optional(
      s.array(s.lazy(() => encryptionAlgorithmAwsKeyManagementServiceKeysApiSchema)),
    ),
    signingAlgorithms: s.optional(
      s.array(s.lazy(() => signingAlgorithmAwsKeyManagementServiceKeysApiSchema)),
    ),
    keyAgreementAlgorithms: s.optional(
      s.array(s.lazy(() => keyAgreementAlgorithmAwsKeyManagementServiceKeysApiSchema)),
    ),
    encapsulationAlgorithms: s.optional(
      s.array(s.lazy(() => encapsulationAlgorithmAwsKeyManagementServiceKeysApiSchema)),
    ),
    multiRegion: s.optional(s.boolean()),
    multiRegionConfiguration: s.optional(s.lazy(() => multiRegionConfigurationSchema)),
    pendingDeletionWindowInDays: s.optional(s.int()),
    macAlgorithms: s.optional(s.array(s.lazy(() => macAlgorithmAwsKeyManagementServiceKeysApiSchema))),
    xksKeyConfiguration: s.optional(s.lazy(() => xksKeyConfigurationTypeSchema)),
    currentKeyMaterialId: s.optional(s.string()),
    _keysMap: {
      awsAccountId: "AWSAccountId",
      keyId: "KeyId",
      arn: "Arn",
      creationDate: "CreationDate",
      enabled: "Enabled",
      description: "Description",
      keyUsage: "KeyUsage",
      keyState: "KeyState",
      deletionDate: "DeletionDate",
      validTo: "ValidTo",
      origin: "Origin",
      customKeyStoreId: "CustomKeyStoreId",
      cloudHsmClusterId: "CloudHsmClusterId",
      expirationModel: "ExpirationModel",
      keyManager: "KeyManager",
      customerMasterKeySpec: "CustomerMasterKeySpec",
      keySpec: "KeySpec",
      encryptionAlgorithms: "EncryptionAlgorithms",
      signingAlgorithms: "SigningAlgorithms",
      keyAgreementAlgorithms: "KeyAgreementAlgorithms",
      encapsulationAlgorithms: "EncapsulationAlgorithms",
      multiRegion: "MultiRegion",
      multiRegionConfiguration: "MultiRegionConfiguration",
      pendingDeletionWindowInDays: "PendingDeletionWindowInDays",
      macAlgorithms: "MacAlgorithms",
      xksKeyConfiguration: "XksKeyConfiguration",
      currentKeyMaterialId: "CurrentKeyMaterialId",
    },
  },
  { additionalProperties: s.json() },
);
