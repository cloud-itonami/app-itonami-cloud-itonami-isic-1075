import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionBatch } from './ProductionBatch.js';
import type { HaccpControlPoint } from './HaccpControlPoint.js';
import type { PackagingUnit } from './PackagingUnit.js';
import type { EquipmentMaintenanceRecord } from './EquipmentMaintenanceRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ProcessPhase {
  export type PropertyKeys =
    | 'actualTemperatureCelsius'
    | 'batchId'
    | 'createdAt'
    | 'durationMinutes'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'maintenanceId'
    | 'phaseId'
    | 'phaseName'
    | 'phaseStatus'
    | 'startedAt'
    | 'targetTemperatureCelsius'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly equipmentMaintenanceRecord: $SingleLinkAccessor<EquipmentMaintenanceRecord>;
    readonly haccpControlPoints: HaccpControlPoint.ObjectSet;
    readonly packagingUnits: PackagingUnit.ObjectSet;
    readonly productionBatch: $SingleLinkAccessor<ProductionBatch>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActualTemperatureCelsius'
     */
    readonly actualTemperatureCelsius: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DurationMinutes'
     */
    readonly durationMinutes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaintenanceId'
     */
    readonly maintenanceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseId'
     */
    readonly phaseId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PhaseName'
     */
    readonly phaseName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseStatus'
     */
    readonly phaseStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartedAt'
     */
    readonly startedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetTemperatureCelsius'
     */
    readonly targetTemperatureCelsius: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProcessPhase, ProcessPhase.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcessPhase.Props = keyof ProcessPhase.Props,
  > = $Osdk.Instance<ProcessPhase, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcessPhase.Props = keyof ProcessPhase.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProcessPhase extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProcessPhase';
  primaryKeyApiName: 'phaseId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProcessPhase.ObjectSet;
    props: ProcessPhase.Props;
    linksType: ProcessPhase.Links;
    strictProps: ProcessPhase.StrictProps;
    requiredProps: 'phaseId';
    apiName: 'ProcessPhase';
    description: 'A discrete manufacturing phase within a production batch, such as prep/portioning, cook, rapid chilling, blast-freezing, packaging, or inspection.';
    displayName: 'Process Phase';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      equipmentMaintenanceRecord: $ObjectMetadata.Link<EquipmentMaintenanceRecord, false>;
      haccpControlPoints: $ObjectMetadata.Link<HaccpControlPoint, true>;
      packagingUnits: $ObjectMetadata.Link<PackagingUnit, true>;
      productionBatch: $ObjectMetadata.Link<ProductionBatch, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'phaseId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActualTemperatureCelsius'
       */
      actualTemperatureCelsius: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DurationMinutes'
       */
      durationMinutes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaintenanceId'
       */
      maintenanceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseId'
       */
      phaseId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseName'
       */
      phaseName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseStatus'
       */
      phaseStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartedAt'
       */
      startedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetTemperatureCelsius'
       */
      targetTemperatureCelsius: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ProcessPhase';
    status: 'ACTIVE';
    titleProperty: 'phaseId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProcessPhase = {
  type: 'object',
  apiName: 'ProcessPhase',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'phaseId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProcessPhase',
  },
} satisfies ProcessPhase & { internalDoNotUseMetadata: { rid: string } } as ProcessPhase;
