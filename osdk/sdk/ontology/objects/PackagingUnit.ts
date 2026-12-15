import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcessPhase } from './ProcessPhase.js';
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

export namespace PackagingUnit {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'metalDetectorResult'
    | 'netWeightGrams'
    | 'packagedAt'
    | 'packagingMethod'
    | 'phaseId'
    | 'sealIntegrityResult'
    | 'storageCondition'
    | 'unitId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly processPhase: $SingleLinkAccessor<ProcessPhase>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'MetalDetectorResult'
     */
    readonly metalDetectorResult: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NetWeightGrams'
     */
    readonly netWeightGrams: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PackagedAt'
     */
    readonly packagedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PackagingMethod'
     */
    readonly packagingMethod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseId'
     */
    readonly phaseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SealIntegrityResult'
     */
    readonly sealIntegrityResult: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StorageCondition'
     */
    readonly storageCondition: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitId'
     */
    readonly unitId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<PackagingUnit, PackagingUnit.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PackagingUnit.Props = keyof PackagingUnit.Props,
  > = $Osdk.Instance<PackagingUnit, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PackagingUnit.Props = keyof PackagingUnit.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PackagingUnit extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PackagingUnit';
  primaryKeyApiName: 'unitId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PackagingUnit.ObjectSet;
    props: PackagingUnit.Props;
    linksType: PackagingUnit.Links;
    strictProps: PackagingUnit.StrictProps;
    requiredProps: 'unitId';
    apiName: 'PackagingUnit';
    description: 'An individual packaged unit of prepared meal or ready dish, tracking seal integrity, packaging method, and inspection results.';
    displayName: 'Packaging Unit';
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
      processPhase: $ObjectMetadata.Link<ProcessPhase, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'unitId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'MetalDetectorResult'
       */
      metalDetectorResult: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NetWeightGrams'
       */
      netWeightGrams: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PackagedAt'
       */
      packagedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PackagingMethod'
       */
      packagingMethod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseId'
       */
      phaseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SealIntegrityResult'
       */
      sealIntegrityResult: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StorageCondition'
       */
      storageCondition: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitId'
       */
      unitId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.PackagingUnit';
    status: 'ACTIVE';
    titleProperty: 'unitId';
    type: 'object';
    visibility: undefined;
  };
}

export const PackagingUnit = {
  type: 'object',
  apiName: 'PackagingUnit',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'unitId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PackagingUnit',
  },
} satisfies PackagingUnit & { internalDoNotUseMetadata: { rid: string } } as PackagingUnit;
