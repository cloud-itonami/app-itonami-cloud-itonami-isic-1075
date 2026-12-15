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

export namespace HaccpControlPoint {
  export type PropertyKeys =
    | 'ccpId'
    | 'compliant'
    | 'correctiveAction'
    | 'createdAt'
    | 'criticalLimit'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hazardType'
    | 'measuredValue'
    | 'monitoredAt'
    | 'phaseId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly processPhase: $SingleLinkAccessor<ProcessPhase>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CcpId'
     */
    readonly ccpId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Compliant'
     */
    readonly compliant: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CorrectiveAction'
     */
    readonly correctiveAction: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CriticalLimit'
     */
    readonly criticalLimit: $PropType['string'] | undefined;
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
     *   display name: 'HazardType'
     */
    readonly hazardType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasuredValue'
     */
    readonly measuredValue: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MonitoredAt'
     */
    readonly monitoredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseId'
     */
    readonly phaseId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<HaccpControlPoint, HaccpControlPoint.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HaccpControlPoint.Props = keyof HaccpControlPoint.Props,
  > = $Osdk.Instance<HaccpControlPoint, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HaccpControlPoint.Props = keyof HaccpControlPoint.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HaccpControlPoint extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HaccpControlPoint';
  primaryKeyApiName: 'ccpId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HaccpControlPoint.ObjectSet;
    props: HaccpControlPoint.Props;
    linksType: HaccpControlPoint.Links;
    strictProps: HaccpControlPoint.StrictProps;
    requiredProps: 'ccpId';
    apiName: 'HaccpControlPoint';
    description: 'A Hazard Analysis and Critical Control Point monitoring record for a specific CCP in the manufacturing process, ensuring food-safety compliance.';
    displayName: 'HACCP Control Point';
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
    primaryKeyApiName: 'ccpId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CcpId'
       */
      ccpId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Compliant'
       */
      compliant: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CorrectiveAction'
       */
      correctiveAction: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CriticalLimit'
       */
      criticalLimit: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HazardType'
       */
      hazardType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasuredValue'
       */
      measuredValue: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MonitoredAt'
       */
      monitoredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseId'
       */
      phaseId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.HaccpControlPoint';
    status: 'ACTIVE';
    titleProperty: 'ccpId';
    type: 'object';
    visibility: undefined;
  };
}

export const HaccpControlPoint = {
  type: 'object',
  apiName: 'HaccpControlPoint',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'ccpId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HaccpControlPoint',
  },
} satisfies HaccpControlPoint & { internalDoNotUseMetadata: { rid: string } } as HaccpControlPoint;
