import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagPackagingDeviation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    metalDetectorResult: {
      displayName: 'MetalDetectorResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    netWeightGrams: {
      displayName: 'NetWeightGrams';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    packagedAt: {
      displayName: 'PackagedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    packagingMethod: {
      displayName: 'PackagingMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sealIntegrityResult: {
      displayName: 'SealIntegrityResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    storageCondition: {
      displayName: 'StorageCondition';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    unitId: {
      displayName: 'UnitId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mark a packaged unit as non-compliant due to seal-integrity failure or metal-detection alert, triggering rework or rejection.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly metalDetectorResult: ActionParam.PrimitiveType<'string'>;

    readonly netWeightGrams?: ActionParam.PrimitiveType<'double'> | null;

    readonly packagedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly packagingMethod: ActionParam.PrimitiveType<'string'>;

    readonly phaseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sealIntegrityResult: ActionParam.PrimitiveType<'string'>;

    readonly storageCondition?: ActionParam.PrimitiveType<'string'> | null;

    readonly unitId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a packaged unit as non-compliant due to seal-integrity failure or metal-detection alert, triggering rework or rejection.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagPackagingDeviation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagPackagingDeviation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a packaged unit as non-compliant due to seal-integrity failure or metal-detection alert, triggering rework or rejection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} metalDetectorResult
 * @param {ActionParam.PrimitiveType<"double">} [netWeightGrams]
 * @param {ActionParam.PrimitiveType<"timestamp">} [packagedAt]
 * @param {ActionParam.PrimitiveType<"string">} packagingMethod
 * @param {ActionParam.PrimitiveType<"string">} [phaseId]
 * @param {ActionParam.PrimitiveType<"string">} sealIntegrityResult
 * @param {ActionParam.PrimitiveType<"string">} [storageCondition]
 * @param {ActionParam.PrimitiveType<"string">} unitId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagPackagingDeviation extends ActionDefinition<flagPackagingDeviation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagPackagingDeviation';
    description: 'Mark a packaged unit as non-compliant due to seal-integrity failure or metal-detection alert, triggering rework or rejection.';
    displayName: 'Flag Packaging Deviation';
    modifiedEntities: {
      PackagingUnit: {
        created: true;
        modified: false;
      };
    };
    parameters: flagPackagingDeviation.ParamsDefinition;
    rid: 'ri.action.flag-packaging-deviation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-packaging-deviation';

    signatures: flagPackagingDeviation.Signatures;
  };
  apiName: 'flagPackagingDeviation';
  type: 'action';
  unsanitizedApiName: 'flag-packaging-deviation';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagPackagingDeviation: flagPackagingDeviation = {
  apiName: 'flagPackagingDeviation',
  type: 'action',
  unsanitizedApiName: 'flag-packaging-deviation',
  osdkMetadata: $osdkMetadata,
};
