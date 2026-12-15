import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionBatch } from './ProductionBatch.js';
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

export namespace RawMaterialLot {
  export type PropertyKeys =
    | 'batchId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expiryDate'
    | 'governanceStatus'
    | 'inspectionResult'
    | 'intakeTemperatureCelsius'
    | 'lotId'
    | 'materialName'
    | 'quantityKg'
    | 'supplierCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly productionBatch: $SingleLinkAccessor<ProductionBatch>;
  }

  export interface Props {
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
     *   display name: 'ExpiryDate'
     */
    readonly expiryDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InspectionResult'
     */
    readonly inspectionResult: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeTemperatureCelsius'
     */
    readonly intakeTemperatureCelsius: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LotId'
     */
    readonly lotId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MaterialName'
     */
    readonly materialName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuantityKg'
     */
    readonly quantityKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SupplierCode'
     */
    readonly supplierCode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RawMaterialLot, RawMaterialLot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RawMaterialLot.Props = keyof RawMaterialLot.Props,
  > = $Osdk.Instance<RawMaterialLot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RawMaterialLot.Props = keyof RawMaterialLot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RawMaterialLot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RawMaterialLot';
  primaryKeyApiName: 'lotId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RawMaterialLot.ObjectSet;
    props: RawMaterialLot.Props;
    linksType: RawMaterialLot.Links;
    strictProps: RawMaterialLot.StrictProps;
    requiredProps: 'lotId';
    apiName: 'RawMaterialLot';
    description: 'A specific lot of raw ingredient received at the plant, with traceability from supplier through intake inspection to batch consumption.';
    displayName: 'Raw Material Lot';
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
      productionBatch: $ObjectMetadata.Link<ProductionBatch, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'lotId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'ExpiryDate'
       */
      expiryDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InspectionResult'
       */
      inspectionResult: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeTemperatureCelsius'
       */
      intakeTemperatureCelsius: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LotId'
       */
      lotId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaterialName'
       */
      materialName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuantityKg'
       */
      quantityKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SupplierCode'
       */
      supplierCode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RawMaterialLot';
    status: 'ACTIVE';
    titleProperty: 'lotId';
    type: 'object';
    visibility: undefined;
  };
}

export const RawMaterialLot = {
  type: 'object',
  apiName: 'RawMaterialLot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'lotId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RawMaterialLot',
  },
} satisfies RawMaterialLot & { internalDoNotUseMetadata: { rid: string } } as RawMaterialLot;
