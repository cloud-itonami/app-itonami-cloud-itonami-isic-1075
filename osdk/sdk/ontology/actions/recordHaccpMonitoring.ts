import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordHaccpMonitoring {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ccpId: {
      displayName: 'CcpId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    compliant: {
      displayName: 'Compliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    correctiveAction: {
      displayName: 'CorrectiveAction';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    criticalLimit: {
      displayName: 'CriticalLimit';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    hazardType: {
      displayName: 'HazardType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    measuredValue: {
      displayName: 'MeasuredValue';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    monitoredAt: {
      displayName: 'MonitoredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: true;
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
   * Log a CCP monitoring event with measured value, compliance determination, and corrective action if needed.
   */
  export interface Params {
    readonly ccpId: ActionParam.PrimitiveType<'string'>;

    readonly compliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly correctiveAction?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly criticalLimit: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardType: ActionParam.PrimitiveType<'string'>;

    readonly measuredValue: ActionParam.PrimitiveType<'string'>;

    readonly monitoredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly phaseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a CCP monitoring event with measured value, compliance determination, and corrective action if needed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordHaccpMonitoring.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordHaccpMonitoring.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a CCP monitoring event with measured value, compliance determination, and corrective action if needed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} ccpId
 * @param {ActionParam.PrimitiveType<"boolean">} [compliant]
 * @param {ActionParam.PrimitiveType<"string">} [correctiveAction]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} criticalLimit
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hazardType
 * @param {ActionParam.PrimitiveType<"string">} measuredValue
 * @param {ActionParam.PrimitiveType<"timestamp">} [monitoredAt]
 * @param {ActionParam.PrimitiveType<"string">} [phaseId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordHaccpMonitoring extends ActionDefinition<recordHaccpMonitoring.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordHaccpMonitoring';
    description: 'Log a CCP monitoring event with measured value, compliance determination, and corrective action if needed.';
    displayName: 'Record HACCP Monitoring';
    modifiedEntities: {
      HaccpControlPoint: {
        created: true;
        modified: false;
      };
    };
    parameters: recordHaccpMonitoring.ParamsDefinition;
    rid: 'ri.action.record-haccp-monitoring';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-haccp-monitoring';

    signatures: recordHaccpMonitoring.Signatures;
  };
  apiName: 'recordHaccpMonitoring';
  type: 'action';
  unsanitizedApiName: 'record-haccp-monitoring';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordHaccpMonitoring: recordHaccpMonitoring = {
  apiName: 'recordHaccpMonitoring',
  type: 'action',
  unsanitizedApiName: 'record-haccp-monitoring',
  osdkMetadata: $osdkMetadata,
};
