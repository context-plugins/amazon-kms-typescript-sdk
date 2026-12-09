export { AmazonKmsClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Alias } from "./resources/alias.js";
export { CryptographicOperations } from "./resources/cryptographic-operations.js";
export { CustomKeyStore } from "./resources/custom-key-store.js";
export { Grant } from "./resources/grant.js";
export { KeyPolicy } from "./resources/key-policy.js";
export { KeyRotation } from "./resources/key-rotation.js";
export { Keys } from "./resources/keys.js";
export { Operations } from "./resources/operations.js";

export { aliasListEntrySchema, type AliasListEntry } from "./models/alias-list-entry.js";
export {
  alreadyExistsExceptionSchema,
  type AlreadyExistsException,
} from "./models/already-exists-exception.js";
export {
  alreadyExistsExceptionErrorSchema,
  type AlreadyExistsExceptionError,
} from "./models/already-exists-exception-error.js";
export {
  cancelKeyDeletionRequestSchema,
  type CancelKeyDeletionRequest,
} from "./models/cancel-key-deletion-request.js";
export {
  cancelKeyDeletionResponseSchema,
  type CancelKeyDeletionResponse,
} from "./models/cancel-key-deletion-response.js";
export {
  cloudHsmClusterInUseExceptionSchema,
  type CloudHsmClusterInUseException,
} from "./models/cloud-hsm-cluster-in-use-exception.js";
export {
  cloudHsmClusterInUseExceptionErrorSchema,
  type CloudHsmClusterInUseExceptionError,
} from "./models/cloud-hsm-cluster-in-use-exception-error.js";
export {
  cloudHsmClusterInvalidConfigurationExceptionSchema,
  type CloudHsmClusterInvalidConfigurationException,
} from "./models/cloud-hsm-cluster-invalid-configuration-exception.js";
export {
  cloudHsmClusterInvalidConfigurationExceptionErrorSchema,
  type CloudHsmClusterInvalidConfigurationExceptionError,
} from "./models/cloud-hsm-cluster-invalid-configuration-exception-error.js";
export { conflictExceptionSchema, type ConflictException } from "./models/conflict-exception.js";
export {
  conflictExceptionErrorSchema,
  type ConflictExceptionError,
} from "./models/conflict-exception-error.js";
export {
  connectCustomKeyStoreRequestSchema,
  type ConnectCustomKeyStoreRequest,
} from "./models/connect-custom-key-store-request.js";
export { ConnectionErrorCode, connectionErrorCodeSchema } from "./models/connection-error-code.js";
export { ConnectionState, connectionStateSchema } from "./models/connection-state.js";
export { Connectivity, connectivitySchema } from "./models/connectivity.js";
export { createAliasRequestSchema, type CreateAliasRequest } from "./models/create-alias-request.js";
export {
  createCustomKeyStoreRequestSchema,
  type CreateCustomKeyStoreRequest,
} from "./models/create-custom-key-store-request.js";
export {
  createCustomKeyStoreResponseSchema,
  type CreateCustomKeyStoreResponse,
} from "./models/create-custom-key-store-response.js";
export { createGrantRequestSchema, type CreateGrantRequest } from "./models/create-grant-request.js";
export { createGrantResponseSchema, type CreateGrantResponse } from "./models/create-grant-response.js";
export { createKeyRequestSchema, type CreateKeyRequest } from "./models/create-key-request.js";
export { createKeyResponseSchema, type CreateKeyResponse } from "./models/create-key-response.js";
export {
  customKeyStoreHasCmKsExceptionSchema,
  type CustomKeyStoreHasCmKsException,
} from "./models/custom-key-store-has-cm-ks-exception.js";
export {
  customKeyStoreHasCmKsExceptionErrorSchema,
  type CustomKeyStoreHasCmKsExceptionError,
} from "./models/custom-key-store-has-cm-ks-exception-error.js";
export {
  customKeyStoreInvalidStateExceptionSchema,
  type CustomKeyStoreInvalidStateException,
} from "./models/custom-key-store-invalid-state-exception.js";
export {
  customKeyStoreInvalidStateExceptionErrorSchema,
  type CustomKeyStoreInvalidStateExceptionError,
} from "./models/custom-key-store-invalid-state-exception-error.js";
export {
  customKeyStoreNotFoundExceptionSchema,
  type CustomKeyStoreNotFoundException,
} from "./models/custom-key-store-not-found-exception.js";
export {
  customKeyStoreNotFoundExceptionErrorSchema,
  type CustomKeyStoreNotFoundExceptionError,
} from "./models/custom-key-store-not-found-exception-error.js";
export { CustomKeyStoreType, customKeyStoreTypeSchema } from "./models/custom-key-store-type.js";
export {
  CustomKeyStoreTypeCustomKeyStoresListEntry,
  customKeyStoreTypeCustomKeyStoresListEntrySchema,
} from "./models/custom-key-store-type-custom-key-stores-list-entry.js";
export {
  customKeyStoresListEntrySchema,
  type CustomKeyStoresListEntry,
} from "./models/custom-key-stores-list-entry.js";
export { CustomerMasterKeySpec, customerMasterKeySpecSchema } from "./models/customer-master-key-spec.js";
export {
  CustomerMasterKeySpecAwsKeyManagementServiceOperationsApi,
  customerMasterKeySpecAwsKeyManagementServiceOperationsApiSchema,
} from "./models/customer-master-key-spec-aws-key-management-service-operations-api.js";
export {
  CustomerMasterKeySpecKeyMetadata,
  customerMasterKeySpecKeyMetadataSchema,
} from "./models/customer-master-key-spec-key-metadata.js";
export { decapsulateRequestSchema, type DecapsulateRequest } from "./models/decapsulate-request.js";
export { decapsulateResponseSchema, type DecapsulateResponse } from "./models/decapsulate-response.js";
export { decryptRequestSchema, type DecryptRequest } from "./models/decrypt-request.js";
export { decryptResponseSchema, type DecryptResponse } from "./models/decrypt-response.js";
export { deleteAliasRequestSchema, type DeleteAliasRequest } from "./models/delete-alias-request.js";
export {
  deleteCustomKeyStoreRequestSchema,
  type DeleteCustomKeyStoreRequest,
} from "./models/delete-custom-key-store-request.js";
export {
  deleteImportedKeyMaterialRequestSchema,
  type DeleteImportedKeyMaterialRequest,
} from "./models/delete-imported-key-material-request.js";
export {
  deleteImportedKeyMaterialResponseSchema,
  type DeleteImportedKeyMaterialResponse,
} from "./models/delete-imported-key-material-response.js";
export {
  dependencyTimeoutExceptionSchema,
  type DependencyTimeoutException,
} from "./models/dependency-timeout-exception.js";
export {
  dependencyTimeoutExceptionErrorSchema,
  type DependencyTimeoutExceptionError,
} from "./models/dependency-timeout-exception-error.js";
export {
  deriveSharedSecretRequestSchema,
  type DeriveSharedSecretRequest,
} from "./models/derive-shared-secret-request.js";
export {
  deriveSharedSecretResponseSchema,
  type DeriveSharedSecretResponse,
} from "./models/derive-shared-secret-response.js";
export {
  describeCustomKeyStoresRequestSchema,
  type DescribeCustomKeyStoresRequest,
} from "./models/describe-custom-key-stores-request.js";
export {
  describeCustomKeyStoresResponseSchema,
  type DescribeCustomKeyStoresResponse,
} from "./models/describe-custom-key-stores-response.js";
export { describeKeyRequestSchema, type DescribeKeyRequest } from "./models/describe-key-request.js";
export { describeKeyResponseSchema, type DescribeKeyResponse } from "./models/describe-key-response.js";
export {
  DestinationEncryptionAlgorithm,
  destinationEncryptionAlgorithmSchema,
} from "./models/destination-encryption-algorithm.js";
export {
  DestinationEncryptionAlgorithmReEncryptResponse,
  destinationEncryptionAlgorithmReEncryptResponseSchema,
} from "./models/destination-encryption-algorithm-re-encrypt-response.js";
export { disableKeyRequestSchema, type DisableKeyRequest } from "./models/disable-key-request.js";
export {
  disableKeyRotationRequestSchema,
  type DisableKeyRotationRequest,
} from "./models/disable-key-rotation-request.js";
export { disabledExceptionSchema, type DisabledException } from "./models/disabled-exception.js";
export {
  disabledExceptionErrorSchema,
  type DisabledExceptionError,
} from "./models/disabled-exception-error.js";
export {
  disconnectCustomKeyStoreRequestSchema,
  type DisconnectCustomKeyStoreRequest,
} from "./models/disconnect-custom-key-store-request.js";
export { DryRunModifier, dryRunModifierSchema } from "./models/dry-run-modifier.js";
export {
  dryRunOperationExceptionSchema,
  type DryRunOperationException,
} from "./models/dry-run-operation-exception.js";
export {
  dryRunOperationExceptionErrorSchema,
  type DryRunOperationExceptionError,
} from "./models/dry-run-operation-exception-error.js";
export { enableKeyRequestSchema, type EnableKeyRequest } from "./models/enable-key-request.js";
export {
  enableKeyRotationRequestSchema,
  type EnableKeyRotationRequest,
} from "./models/enable-key-rotation-request.js";
export { encapsulateRequestSchema, type EncapsulateRequest } from "./models/encapsulate-request.js";
export { encapsulateResponseSchema, type EncapsulateResponse } from "./models/encapsulate-response.js";
export { EncapsulationAlgorithm, encapsulationAlgorithmSchema } from "./models/encapsulation-algorithm.js";
export {
  EncapsulationAlgorithmAwsKeyManagementServiceKeysApi,
  encapsulationAlgorithmAwsKeyManagementServiceKeysApiSchema,
} from "./models/encapsulation-algorithm-aws-key-management-service-keys-api.js";
export {
  EncapsulationAlgorithmEncapsulateResponse,
  encapsulationAlgorithmEncapsulateResponseSchema,
} from "./models/encapsulation-algorithm-encapsulate-response.js";
export {
  EncapsulationAlgorithmGetPublicKeyResponse,
  encapsulationAlgorithmGetPublicKeyResponseSchema,
} from "./models/encapsulation-algorithm-get-public-key-response.js";
export { encryptRequestSchema, type EncryptRequest } from "./models/encrypt-request.js";
export { encryptResponseSchema, type EncryptResponse } from "./models/encrypt-response.js";
export { EncryptionAlgorithm, encryptionAlgorithmSchema } from "./models/encryption-algorithm.js";
export {
  EncryptionAlgorithmAwsKeyManagementServiceKeysApi,
  encryptionAlgorithmAwsKeyManagementServiceKeysApiSchema,
} from "./models/encryption-algorithm-aws-key-management-service-keys-api.js";
export {
  EncryptionAlgorithmDecryptResponse,
  encryptionAlgorithmDecryptResponseSchema,
} from "./models/encryption-algorithm-decrypt-response.js";
export {
  EncryptionAlgorithmEncryptRequest,
  encryptionAlgorithmEncryptRequestSchema,
} from "./models/encryption-algorithm-encrypt-request.js";
export {
  EncryptionAlgorithmEncryptResponse,
  encryptionAlgorithmEncryptResponseSchema,
} from "./models/encryption-algorithm-encrypt-response.js";
export {
  EncryptionAlgorithmGetPublicKeyResponse,
  encryptionAlgorithmGetPublicKeyResponseSchema,
} from "./models/encryption-algorithm-get-public-key-response.js";
export { ExpirationModel, expirationModelSchema } from "./models/expiration-model.js";
export {
  ExpirationModelAwsKeyManagementServiceKeysApi,
  expirationModelAwsKeyManagementServiceKeysApiSchema,
} from "./models/expiration-model-aws-key-management-service-keys-api.js";
export {
  ExpirationModelAwsKeyManagementServiceOperationsApi,
  expirationModelAwsKeyManagementServiceOperationsApiSchema,
} from "./models/expiration-model-aws-key-management-service-operations-api.js";
export {
  expiredImportTokenExceptionSchema,
  type ExpiredImportTokenException,
} from "./models/expired-import-token-exception.js";
export {
  expiredImportTokenExceptionErrorSchema,
  type ExpiredImportTokenExceptionError,
} from "./models/expired-import-token-exception-error.js";
export {
  generateDataKeyPairRequestSchema,
  type GenerateDataKeyPairRequest,
} from "./models/generate-data-key-pair-request.js";
export {
  generateDataKeyPairResponseSchema,
  type GenerateDataKeyPairResponse,
} from "./models/generate-data-key-pair-response.js";
export {
  generateDataKeyPairWithoutPlaintextRequestSchema,
  type GenerateDataKeyPairWithoutPlaintextRequest,
} from "./models/generate-data-key-pair-without-plaintext-request.js";
export {
  generateDataKeyPairWithoutPlaintextResponseSchema,
  type GenerateDataKeyPairWithoutPlaintextResponse,
} from "./models/generate-data-key-pair-without-plaintext-response.js";
export {
  generateDataKeyRequestSchema,
  type GenerateDataKeyRequest,
} from "./models/generate-data-key-request.js";
export {
  generateDataKeyResponseSchema,
  type GenerateDataKeyResponse,
} from "./models/generate-data-key-response.js";
export {
  generateDataKeyWithoutPlaintextRequestSchema,
  type GenerateDataKeyWithoutPlaintextRequest,
} from "./models/generate-data-key-without-plaintext-request.js";
export {
  generateDataKeyWithoutPlaintextResponseSchema,
  type GenerateDataKeyWithoutPlaintextResponse,
} from "./models/generate-data-key-without-plaintext-response.js";
export { generateMacRequestSchema, type GenerateMacRequest } from "./models/generate-mac-request.js";
export { generateMacResponseSchema, type GenerateMacResponse } from "./models/generate-mac-response.js";
export { generateRandomRequestSchema, type GenerateRandomRequest } from "./models/generate-random-request.js";
export {
  generateRandomResponseSchema,
  type GenerateRandomResponse,
} from "./models/generate-random-response.js";
export {
  getKeyLastUsageRequestSchema,
  type GetKeyLastUsageRequest,
} from "./models/get-key-last-usage-request.js";
export {
  getKeyLastUsageResponseSchema,
  type GetKeyLastUsageResponse,
} from "./models/get-key-last-usage-response.js";
export { getKeyPolicyRequestSchema, type GetKeyPolicyRequest } from "./models/get-key-policy-request.js";
export { getKeyPolicyResponseSchema, type GetKeyPolicyResponse } from "./models/get-key-policy-response.js";
export {
  getKeyRotationStatusRequestSchema,
  type GetKeyRotationStatusRequest,
} from "./models/get-key-rotation-status-request.js";
export {
  getKeyRotationStatusResponseSchema,
  type GetKeyRotationStatusResponse,
} from "./models/get-key-rotation-status-response.js";
export {
  getParametersForImportRequestSchema,
  type GetParametersForImportRequest,
} from "./models/get-parameters-for-import-request.js";
export {
  getParametersForImportResponseSchema,
  type GetParametersForImportResponse,
} from "./models/get-parameters-for-import-response.js";
export { getPublicKeyRequestSchema, type GetPublicKeyRequest } from "./models/get-public-key-request.js";
export { getPublicKeyResponseSchema, type GetPublicKeyResponse } from "./models/get-public-key-response.js";
export { grantConstraintsSchema, type GrantConstraints } from "./models/grant-constraints.js";
export { grantListEntrySchema, type GrantListEntry } from "./models/grant-list-entry.js";
export {
  grantListEntryAwsKeyManagementServiceOperationsApiSchema,
  type GrantListEntryAwsKeyManagementServiceOperationsApi,
} from "./models/grant-list-entry-aws-key-management-service-operations-api.js";
export {
  importKeyMaterialRequestSchema,
  type ImportKeyMaterialRequest,
} from "./models/import-key-material-request.js";
export {
  importKeyMaterialResponseSchema,
  type ImportKeyMaterialResponse,
} from "./models/import-key-material-response.js";
export { ImportState, importStateSchema } from "./models/import-state.js";
export { ImportType, importTypeSchema } from "./models/import-type.js";
export { IncludeKeyMaterial, includeKeyMaterialSchema } from "./models/include-key-material.js";
export { incorrectKeyExceptionSchema, type IncorrectKeyException } from "./models/incorrect-key-exception.js";
export {
  incorrectKeyExceptionErrorSchema,
  type IncorrectKeyExceptionError,
} from "./models/incorrect-key-exception-error.js";
export {
  invalidAliasNameExceptionSchema,
  type InvalidAliasNameException,
} from "./models/invalid-alias-name-exception.js";
export {
  invalidAliasNameExceptionErrorSchema,
  type InvalidAliasNameExceptionError,
} from "./models/invalid-alias-name-exception-error.js";
export { invalidArnExceptionSchema, type InvalidArnException } from "./models/invalid-arn-exception.js";
export {
  invalidArnExceptionErrorSchema,
  type InvalidArnExceptionError,
} from "./models/invalid-arn-exception-error.js";
export {
  invalidCiphertextExceptionSchema,
  type InvalidCiphertextException,
} from "./models/invalid-ciphertext-exception.js";
export {
  invalidCiphertextExceptionErrorSchema,
  type InvalidCiphertextExceptionError,
} from "./models/invalid-ciphertext-exception-error.js";
export {
  invalidGrantTokenExceptionSchema,
  type InvalidGrantTokenException,
} from "./models/invalid-grant-token-exception.js";
export {
  invalidGrantTokenExceptionErrorSchema,
  type InvalidGrantTokenExceptionError,
} from "./models/invalid-grant-token-exception-error.js";
export {
  invalidMarkerExceptionSchema,
  type InvalidMarkerException,
} from "./models/invalid-marker-exception.js";
export {
  invalidMarkerExceptionErrorSchema,
  type InvalidMarkerExceptionError,
} from "./models/invalid-marker-exception-error.js";
export { kmsInternalExceptionSchema, type KmsInternalException } from "./models/kms-internal-exception.js";
export {
  kmsInternalExceptionErrorSchema,
  type KmsInternalExceptionError,
} from "./models/kms-internal-exception-error.js";
export {
  kmsInvalidStateExceptionSchema,
  type KmsInvalidStateException,
} from "./models/kms-invalid-state-exception.js";
export {
  kmsInvalidStateExceptionErrorSchema,
  type KmsInvalidStateExceptionError,
} from "./models/kms-invalid-state-exception-error.js";
export { KeyAgreementAlgorithm, keyAgreementAlgorithmSchema } from "./models/key-agreement-algorithm.js";
export {
  KeyAgreementAlgorithmAwsKeyManagementServiceKeysApi,
  keyAgreementAlgorithmAwsKeyManagementServiceKeysApiSchema,
} from "./models/key-agreement-algorithm-aws-key-management-service-keys-api.js";
export {
  KeyAgreementAlgorithmGetPublicKeyResponse,
  keyAgreementAlgorithmGetPublicKeyResponseSchema,
} from "./models/key-agreement-algorithm-get-public-key-response.js";
export { KeyEncryptionAlgorithm, keyEncryptionAlgorithmSchema } from "./models/key-encryption-algorithm.js";
export { keyLastUsageDataSchema, type KeyLastUsageData } from "./models/key-last-usage-data.js";
export { keyListEntrySchema, type KeyListEntry } from "./models/key-list-entry.js";
export { KeyManager, keyManagerSchema } from "./models/key-manager.js";
export { KeyMaterialState, keyMaterialStateSchema } from "./models/key-material-state.js";
export { keyMetadataSchema, type KeyMetadata } from "./models/key-metadata.js";
export { KeyOrigin, keyOriginSchema } from "./models/key-origin.js";
export { KeyPairSpec, keyPairSpecSchema } from "./models/key-pair-spec.js";
export {
  KeyPairSpecVariantFbrtgy,
  keyPairSpecVariantFbrtgySchema,
} from "./models/key-pair-spec-variant-fbrtgy.js";
export { KeySpec, keySpecSchema } from "./models/key-spec.js";
export {
  KeySpecAwsKeyManagementServiceKeysApi,
  keySpecAwsKeyManagementServiceKeysApiSchema,
} from "./models/key-spec-aws-key-management-service-keys-api.js";
export {
  KeySpecGenerateDataKeyWithoutPlaintextRequest,
  keySpecGenerateDataKeyWithoutPlaintextRequestSchema,
} from "./models/key-spec-generate-data-key-without-plaintext-request.js";
export {
  KeySpecGetPublicKeyResponse,
  keySpecGetPublicKeyResponseSchema,
} from "./models/key-spec-get-public-key-response.js";
export { KeySpecKeyMetadata, keySpecKeyMetadataSchema } from "./models/key-spec-key-metadata.js";
export { KeyState, keyStateSchema } from "./models/key-state.js";
export {
  keyUnavailableExceptionSchema,
  type KeyUnavailableException,
} from "./models/key-unavailable-exception.js";
export {
  keyUnavailableExceptionErrorSchema,
  type KeyUnavailableExceptionError,
} from "./models/key-unavailable-exception-error.js";
export { KeyUsage, keyUsageSchema } from "./models/key-usage.js";
export {
  KeyUsageAwsKeyManagementServiceOperationsApi,
  keyUsageAwsKeyManagementServiceOperationsApiSchema,
} from "./models/key-usage-aws-key-management-service-operations-api.js";
export { KeyUsageKeyMetadata, keyUsageKeyMetadataSchema } from "./models/key-usage-key-metadata.js";
export {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "./models/limit-exceeded-exception.js";
export {
  limitExceededExceptionErrorSchema,
  type LimitExceededExceptionError,
} from "./models/limit-exceeded-exception-error.js";
export { listAliasesRequestSchema, type ListAliasesRequest } from "./models/list-aliases-request.js";
export { listAliasesResponseSchema, type ListAliasesResponse } from "./models/list-aliases-response.js";
export { listGrantsRequestSchema, type ListGrantsRequest } from "./models/list-grants-request.js";
export { listGrantsResponseSchema, type ListGrantsResponse } from "./models/list-grants-response.js";
export {
  listKeyPoliciesRequestSchema,
  type ListKeyPoliciesRequest,
} from "./models/list-key-policies-request.js";
export {
  listKeyPoliciesResponseSchema,
  type ListKeyPoliciesResponse,
} from "./models/list-key-policies-response.js";
export {
  listKeyRotationsRequestSchema,
  type ListKeyRotationsRequest,
} from "./models/list-key-rotations-request.js";
export {
  listKeyRotationsResponseSchema,
  type ListKeyRotationsResponse,
} from "./models/list-key-rotations-response.js";
export { listKeysRequestSchema, type ListKeysRequest } from "./models/list-keys-request.js";
export { listKeysResponseSchema, type ListKeysResponse } from "./models/list-keys-response.js";
export {
  listResourceTagsRequestSchema,
  type ListResourceTagsRequest,
} from "./models/list-resource-tags-request.js";
export {
  listResourceTagsResponseSchema,
  type ListResourceTagsResponse,
} from "./models/list-resource-tags-response.js";
export {
  listRetirableGrantsRequestSchema,
  type ListRetirableGrantsRequest,
} from "./models/list-retirable-grants-request.js";
export { MacAlgorithm, macAlgorithmSchema } from "./models/mac-algorithm.js";
export {
  MacAlgorithmAwsKeyManagementServiceKeysApi,
  macAlgorithmAwsKeyManagementServiceKeysApiSchema,
} from "./models/mac-algorithm-aws-key-management-service-keys-api.js";
export {
  MacAlgorithmAwsKeyManagementServiceOperationsApi,
  macAlgorithmAwsKeyManagementServiceOperationsApiSchema,
} from "./models/mac-algorithm-aws-key-management-service-operations-api.js";
export {
  MacAlgorithmGenerateMacResponse,
  macAlgorithmGenerateMacResponseSchema,
} from "./models/mac-algorithm-generate-mac-response.js";
export {
  MacAlgorithmVerifyMacRequest,
  macAlgorithmVerifyMacRequestSchema,
} from "./models/mac-algorithm-verify-mac-request.js";
export {
  MacAlgorithmVerifyMacResponse,
  macAlgorithmVerifyMacResponseSchema,
} from "./models/mac-algorithm-verify-mac-response.js";
export { MessageType, messageTypeSchema } from "./models/message-type.js";
export {
  multiRegionConfigurationSchema,
  type MultiRegionConfiguration,
} from "./models/multi-region-configuration.js";
export { multiRegionKeySchema, type MultiRegionKey } from "./models/multi-region-key.js";
export { MultiRegionKeyType, multiRegionKeyTypeSchema } from "./models/multi-region-key-type.js";
export { notFoundExceptionSchema, type NotFoundException } from "./models/not-found-exception.js";
export {
  notFoundExceptionErrorSchema,
  type NotFoundExceptionError,
} from "./models/not-found-exception-error.js";
export { Operation, operationSchema } from "./models/operation.js";
export {
  OperationAwsKeyManagementServiceOperationsApi,
  operationAwsKeyManagementServiceOperationsApiSchema,
} from "./models/operation-aws-key-management-service-operations-api.js";
export {
  OperationGrantListEntry,
  operationGrantListEntrySchema,
} from "./models/operation-grant-list-entry.js";
export { Origin, originSchema } from "./models/origin.js";
export { OriginKeyMetadata, originKeyMetadataSchema } from "./models/origin-key-metadata.js";
export { putKeyPolicyRequestSchema, type PutKeyPolicyRequest } from "./models/put-key-policy-request.js";
export { reEncryptRequestSchema, type ReEncryptRequest } from "./models/re-encrypt-request.js";
export { reEncryptResponseSchema, type ReEncryptResponse } from "./models/re-encrypt-response.js";
export { recipientInfoSchema, type RecipientInfo } from "./models/recipient-info.js";
export { replicateKeyRequestSchema, type ReplicateKeyRequest } from "./models/replicate-key-request.js";
export { replicateKeyResponseSchema, type ReplicateKeyResponse } from "./models/replicate-key-response.js";
export { retireGrantRequestSchema, type RetireGrantRequest } from "./models/retire-grant-request.js";
export { revokeGrantRequestSchema, type RevokeGrantRequest } from "./models/revoke-grant-request.js";
export {
  rotateKeyOnDemandRequestSchema,
  type RotateKeyOnDemandRequest,
} from "./models/rotate-key-on-demand-request.js";
export {
  rotateKeyOnDemandResponseSchema,
  type RotateKeyOnDemandResponse,
} from "./models/rotate-key-on-demand-response.js";
export { RotationType, rotationTypeSchema } from "./models/rotation-type.js";
export { rotationsListEntrySchema, type RotationsListEntry } from "./models/rotations-list-entry.js";
export {
  scheduleKeyDeletionRequestSchema,
  type ScheduleKeyDeletionRequest,
} from "./models/schedule-key-deletion-request.js";
export {
  scheduleKeyDeletionResponseSchema,
  type ScheduleKeyDeletionResponse,
} from "./models/schedule-key-deletion-response.js";
export { signRequestSchema, type SignRequest } from "./models/sign-request.js";
export {
  signRequestAwsKeyManagementServiceOperationsApiSchema,
  type SignRequestAwsKeyManagementServiceOperationsApi,
} from "./models/sign-request-aws-key-management-service-operations-api.js";
export { signResponseSchema, type SignResponse } from "./models/sign-response.js";
export { SigningAlgorithm, signingAlgorithmSchema } from "./models/signing-algorithm.js";
export {
  SigningAlgorithmAwsKeyManagementServiceKeysApi,
  signingAlgorithmAwsKeyManagementServiceKeysApiSchema,
} from "./models/signing-algorithm-aws-key-management-service-keys-api.js";
export {
  SigningAlgorithmSignRequest,
  signingAlgorithmSignRequestSchema,
} from "./models/signing-algorithm-sign-request.js";
export {
  SigningAlgorithmSignResponse,
  signingAlgorithmSignResponseSchema,
} from "./models/signing-algorithm-sign-response.js";
export {
  SigningAlgorithmVerifyRequest,
  signingAlgorithmVerifyRequestSchema,
} from "./models/signing-algorithm-verify-request.js";
export {
  SigningAlgorithmVerifyResponse,
  signingAlgorithmVerifyResponseSchema,
} from "./models/signing-algorithm-verify-response.js";
export {
  SourceEncryptionAlgorithm,
  sourceEncryptionAlgorithmSchema,
} from "./models/source-encryption-algorithm.js";
export {
  SourceEncryptionAlgorithmReEncryptResponse,
  sourceEncryptionAlgorithmReEncryptResponseSchema,
} from "./models/source-encryption-algorithm-re-encrypt-response.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { tagResourceRequestSchema, type TagResourceRequest } from "./models/tag-resource-request.js";
export { untagResourceRequestSchema, type UntagResourceRequest } from "./models/untag-resource-request.js";
export { updateAliasRequestSchema, type UpdateAliasRequest } from "./models/update-alias-request.js";
export {
  updateCustomKeyStoreRequestSchema,
  type UpdateCustomKeyStoreRequest,
} from "./models/update-custom-key-store-request.js";
export {
  updateKeyDescriptionRequestSchema,
  type UpdateKeyDescriptionRequest,
} from "./models/update-key-description-request.js";
export {
  updatePrimaryRegionRequestSchema,
  type UpdatePrimaryRegionRequest,
} from "./models/update-primary-region-request.js";
export { verifyMacRequestSchema, type VerifyMacRequest } from "./models/verify-mac-request.js";
export {
  verifyMacRequestAwsKeyManagementServiceOperationsApiSchema,
  type VerifyMacRequestAwsKeyManagementServiceOperationsApi,
} from "./models/verify-mac-request-aws-key-management-service-operations-api.js";
export { verifyMacResponseSchema, type VerifyMacResponse } from "./models/verify-mac-response.js";
export { verifyRequestSchema, type VerifyRequest } from "./models/verify-request.js";
export { verifyResponseSchema, type VerifyResponse } from "./models/verify-response.js";
export { WrappingAlgorithm, wrappingAlgorithmSchema } from "./models/wrapping-algorithm.js";
export { WrappingKeySpec, wrappingKeySpecSchema } from "./models/wrapping-key-spec.js";
export { XAmzTarget, xAmzTargetSchema } from "./models/xamz-target.js";
export {
  XAmzTargetAwsKeyManagementServiceCryptographicOperationsApi,
  xAmzTargetAwsKeyManagementServiceCryptographicOperationsApiSchema,
} from "./models/xamz-target-aws-key-management-service-cryptographic-operations-api.js";
export {
  XAmzTargetAwsKeyManagementServiceCustomKeyStoreApi,
  xAmzTargetAwsKeyManagementServiceCustomKeyStoreApiSchema,
} from "./models/xamz-target-aws-key-management-service-custom-key-store-api.js";
export {
  XAmzTargetAwsKeyManagementServiceGrantApi,
  xAmzTargetAwsKeyManagementServiceGrantApiSchema,
} from "./models/xamz-target-aws-key-management-service-grant-api.js";
export {
  XAmzTargetAwsKeyManagementServiceKeyPolicyApi,
  xAmzTargetAwsKeyManagementServiceKeyPolicyApiSchema,
} from "./models/xamz-target-aws-key-management-service-key-policy-api.js";
export {
  XAmzTargetAwsKeyManagementServiceKeyRotationApi,
  xAmzTargetAwsKeyManagementServiceKeyRotationApiSchema,
} from "./models/xamz-target-aws-key-management-service-key-rotation-api.js";
export {
  XAmzTargetAwsKeyManagementServiceKeysApi,
  xAmzTargetAwsKeyManagementServiceKeysApiSchema,
} from "./models/xamz-target-aws-key-management-service-keys-api.js";
export {
  XAmzTargetCancelKeyDeletion,
  xAmzTargetCancelKeyDeletionSchema,
} from "./models/xamz-target-cancel-key-deletion.js";
export {
  XAmzTargetCreateCustomKeyStore,
  xAmzTargetCreateCustomKeyStoreSchema,
} from "./models/xamz-target-create-custom-key-store.js";
export { XAmzTargetDecrypt, xAmzTargetDecryptSchema } from "./models/xamz-target-decrypt.js";
export { XAmzTargetDeleteAlias, xAmzTargetDeleteAliasSchema } from "./models/xamz-target-delete-alias.js";
export {
  XAmzTargetDeleteCustomKeyStore,
  xAmzTargetDeleteCustomKeyStoreSchema,
} from "./models/xamz-target-delete-custom-key-store.js";
export {
  XAmzTargetDeleteImportedKeyMaterial,
  xAmzTargetDeleteImportedKeyMaterialSchema,
} from "./models/xamz-target-delete-imported-key-material.js";
export {
  XAmzTargetDeriveSharedSecret,
  xAmzTargetDeriveSharedSecretSchema,
} from "./models/xamz-target-derive-shared-secret.js";
export {
  XAmzTargetDescribeCustomKeyStores,
  xAmzTargetDescribeCustomKeyStoresSchema,
} from "./models/xamz-target-describe-custom-key-stores.js";
export { XAmzTargetDescribeKey, xAmzTargetDescribeKeySchema } from "./models/xamz-target-describe-key.js";
export { XAmzTargetDisableKey, xAmzTargetDisableKeySchema } from "./models/xamz-target-disable-key.js";
export {
  XAmzTargetDisconnectCustomKeyStore,
  xAmzTargetDisconnectCustomKeyStoreSchema,
} from "./models/xamz-target-disconnect-custom-key-store.js";
export { XAmzTargetEnableKey, xAmzTargetEnableKeySchema } from "./models/xamz-target-enable-key.js";
export {
  XAmzTargetEnableKeyRotation,
  xAmzTargetEnableKeyRotationSchema,
} from "./models/xamz-target-enable-key-rotation.js";
export { XAmzTargetEncapsulate, xAmzTargetEncapsulateSchema } from "./models/xamz-target-encapsulate.js";
export { XAmzTargetEncrypt, xAmzTargetEncryptSchema } from "./models/xamz-target-encrypt.js";
export {
  XAmzTargetGenerateDataKey,
  xAmzTargetGenerateDataKeySchema,
} from "./models/xamz-target-generate-data-key.js";
export {
  XAmzTargetGenerateDataKeyPair,
  xAmzTargetGenerateDataKeyPairSchema,
} from "./models/xamz-target-generate-data-key-pair.js";
export {
  XAmzTargetGenerateDataKeyPairWithoutPlaintext,
  xAmzTargetGenerateDataKeyPairWithoutPlaintextSchema,
} from "./models/xamz-target-generate-data-key-pair-without-plaintext.js";
export {
  XAmzTargetGenerateDataKeyWithoutPlaintext,
  xAmzTargetGenerateDataKeyWithoutPlaintextSchema,
} from "./models/xamz-target-generate-data-key-without-plaintext.js";
export { XAmzTargetGenerateMac, xAmzTargetGenerateMacSchema } from "./models/xamz-target-generate-mac.js";
export {
  XAmzTargetGenerateRandom,
  xAmzTargetGenerateRandomSchema,
} from "./models/xamz-target-generate-random.js";
export {
  XAmzTargetGetKeyLastUsage,
  xAmzTargetGetKeyLastUsageSchema,
} from "./models/xamz-target-get-key-last-usage.js";
export {
  XAmzTargetGetKeyRotationStatus,
  xAmzTargetGetKeyRotationStatusSchema,
} from "./models/xamz-target-get-key-rotation-status.js";
export {
  XAmzTargetGetParametersForImport,
  xAmzTargetGetParametersForImportSchema,
} from "./models/xamz-target-get-parameters-for-import.js";
export { XAmzTargetGetPublicKey, xAmzTargetGetPublicKeySchema } from "./models/xamz-target-get-public-key.js";
export {
  XAmzTargetImportKeyMaterial,
  xAmzTargetImportKeyMaterialSchema,
} from "./models/xamz-target-import-key-material.js";
export { XAmzTargetListAliases, xAmzTargetListAliasesSchema } from "./models/xamz-target-list-aliases.js";
export { XAmzTargetListGrants, xAmzTargetListGrantsSchema } from "./models/xamz-target-list-grants.js";
export {
  XAmzTargetListKeyPolicies,
  xAmzTargetListKeyPoliciesSchema,
} from "./models/xamz-target-list-key-policies.js";
export {
  XAmzTargetListKeyRotations,
  xAmzTargetListKeyRotationsSchema,
} from "./models/xamz-target-list-key-rotations.js";
export { XAmzTargetListKeys, xAmzTargetListKeysSchema } from "./models/xamz-target-list-keys.js";
export {
  XAmzTargetListResourceTags,
  xAmzTargetListResourceTagsSchema,
} from "./models/xamz-target-list-resource-tags.js";
export {
  XAmzTargetListRetirableGrants,
  xAmzTargetListRetirableGrantsSchema,
} from "./models/xamz-target-list-retirable-grants.js";
export { XAmzTargetPutKeyPolicy, xAmzTargetPutKeyPolicySchema } from "./models/xamz-target-put-key-policy.js";
export { XAmzTargetReEncrypt, xAmzTargetReEncryptSchema } from "./models/xamz-target-re-encrypt.js";
export { XAmzTargetReplicateKey, xAmzTargetReplicateKeySchema } from "./models/xamz-target-replicate-key.js";
export { XAmzTargetRetireGrant, xAmzTargetRetireGrantSchema } from "./models/xamz-target-retire-grant.js";
export { XAmzTargetRevokeGrant, xAmzTargetRevokeGrantSchema } from "./models/xamz-target-revoke-grant.js";
export {
  XAmzTargetRotateKeyOnDemand,
  xAmzTargetRotateKeyOnDemandSchema,
} from "./models/xamz-target-rotate-key-on-demand.js";
export {
  XAmzTargetScheduleKeyDeletion,
  xAmzTargetScheduleKeyDeletionSchema,
} from "./models/xamz-target-schedule-key-deletion.js";
export { XAmzTargetSign, xAmzTargetSignSchema } from "./models/xamz-target-sign.js";
export { XAmzTargetTagResource, xAmzTargetTagResourceSchema } from "./models/xamz-target-tag-resource.js";
export {
  XAmzTargetUntagResource,
  xAmzTargetUntagResourceSchema,
} from "./models/xamz-target-untag-resource.js";
export { XAmzTargetUpdateAlias, xAmzTargetUpdateAliasSchema } from "./models/xamz-target-update-alias.js";
export {
  XAmzTargetUpdateCustomKeyStore,
  xAmzTargetUpdateCustomKeyStoreSchema,
} from "./models/xamz-target-update-custom-key-store.js";
export {
  XAmzTargetUpdateKeyDescription,
  xAmzTargetUpdateKeyDescriptionSchema,
} from "./models/xamz-target-update-key-description.js";
export {
  XAmzTargetUpdatePrimaryRegion,
  xAmzTargetUpdatePrimaryRegionSchema,
} from "./models/xamz-target-update-primary-region.js";
export { XAmzTargetVerify, xAmzTargetVerifySchema } from "./models/xamz-target-verify.js";
export { XAmzTargetVerifyMac, xAmzTargetVerifyMacSchema } from "./models/xamz-target-verify-mac.js";
export {
  xksKeyConfigurationTypeSchema,
  type XksKeyConfigurationType,
} from "./models/xks-key-configuration-type.js";
export {
  xksProxyAuthenticationCredentialTypeSchema,
  type XksProxyAuthenticationCredentialType,
} from "./models/xks-proxy-authentication-credential-type.js";
export {
  xksProxyConfigurationTypeSchema,
  type XksProxyConfigurationType,
} from "./models/xks-proxy-configuration-type.js";
export { XksProxyConnectivity, xksProxyConnectivitySchema } from "./models/xks-proxy-connectivity.js";
export {
  XksProxyConnectivityUpdateCustomKeyStoreRequest,
  xksProxyConnectivityUpdateCustomKeyStoreRequestSchema,
} from "./models/xks-proxy-connectivity-update-custom-key-store-request.js";

export {
  CoreError as AmazonKmsError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
