import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceBatchPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualYield: {
      displayName: 'ActualYield';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    batchStatus: {
      displayName: 'BatchStatus';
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
    plannedQuantity: {
      displayName: 'PlannedQuantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    productCode: {
      displayName: 'ProductCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recipeVersion: {
      displayName: 'RecipeVersion';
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
   * Transition a production batch to the next process phase (prep → cook → chill/freeze → package → inspect), updating batch status accordingly.
   */
  export interface Params {
    readonly actualYield?: ActionParam.PrimitiveType<'integer'> | null;

    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly batchStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly plannedQuantity: ActionParam.PrimitiveType<'integer'>;

    readonly productCode: ActionParam.PrimitiveType<'string'>;

    readonly recipeVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transition a production batch to the next process phase (prep → cook → chill/freeze → package → inspect), updating batch status accordingly.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceBatchPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceBatchPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transition a production batch to the next process phase (prep → cook → chill/freeze → package → inspect), updating batch status accordingly.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [actualYield]
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"string">} [batchStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} plannedQuantity
 * @param {ActionParam.PrimitiveType<"string">} productCode
 * @param {ActionParam.PrimitiveType<"string">} recipeVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceBatchPhase extends ActionDefinition<advanceBatchPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceBatchPhase';
    description: 'Transition a production batch to the next process phase (prep → cook → chill/freeze → package → inspect), updating batch status accordingly.';
    displayName: 'Advance Batch Phase';
    modifiedEntities: {
      ProductionBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceBatchPhase.ParamsDefinition;
    rid: 'ri.action.advance-batch-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-batch-phase';

    signatures: advanceBatchPhase.Signatures;
  };
  apiName: 'advanceBatchPhase';
  type: 'action';
  unsanitizedApiName: 'advance-batch-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceBatchPhase: advanceBatchPhase = {
  apiName: 'advanceBatchPhase',
  type: 'action',
  unsanitizedApiName: 'advance-batch-phase',
  osdkMetadata: $osdkMetadata,
};
