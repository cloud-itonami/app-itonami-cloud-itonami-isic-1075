import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1075 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A single manufacturing batch of prepared meals or ready dishes, tracking the full lifecycle from raw-material intake through cook, chill/freeze, packaging, and inspection.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    productCode: str(),
    recipeVersion: str(),
    plannedQuantity: int(),
    actualYield: int(),
    batchStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRawMaterialLot = defineObject({
  apiName: "RawMaterialLot",
  displayName: "Raw Material Lot",
  pluralDisplayName: "Raw Material Lots",
  description: "A specific lot of raw ingredient received at the plant, with traceability from supplier through intake inspection to batch consumption.",
  primaryKeyPropertyApiName: "lotId",
  titlePropertyApiName: "lotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lotId: str(),
    materialName: str(),
    supplierCode: str(),
    quantityKg: dbl(),
    expiryDate: ts(),
    intakeTemperatureCelsius: dbl(),
    inspectionResult: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessPhase = defineObject({
  apiName: "ProcessPhase",
  displayName: "Process Phase",
  pluralDisplayName: "Process Phases",
  description: "A discrete manufacturing phase within a production batch, such as prep/portioning, cook, rapid chilling, blast-freezing, packaging, or inspection.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    targetTemperatureCelsius: dbl(),
    actualTemperatureCelsius: dbl(),
    durationMinutes: int(),
    phaseStatus: str(),
    startedAt: ts(),
    batchId: str(),
    maintenanceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHaccpControlPoint = defineObject({
  apiName: "HaccpControlPoint",
  displayName: "HACCP Control Point",
  pluralDisplayName: "HACCP Control Points",
  description: "A Hazard Analysis and Critical Control Point monitoring record for a specific CCP in the manufacturing process, ensuring food-safety compliance.",
  primaryKeyPropertyApiName: "ccpId",
  titlePropertyApiName: "ccpId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ccpId: str(),
    hazardType: str(),
    criticalLimit: str(),
    measuredValue: str(),
    compliant: bool(),
    correctiveAction: str(),
    monitoredAt: ts(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPackagingUnit = defineObject({
  apiName: "PackagingUnit",
  displayName: "Packaging Unit",
  pluralDisplayName: "Packaging Units",
  description: "An individual packaged unit of prepared meal or ready dish, tracking seal integrity, packaging method, and inspection results.",
  primaryKeyPropertyApiName: "unitId",
  titlePropertyApiName: "unitId",
  implementsInterfaces: interfaceMapping,
  properties: {
    unitId: str(),
    packagingMethod: str(),
    sealIntegrityResult: str(),
    metalDetectorResult: str(),
    netWeightGrams: dbl(),
    packagedAt: ts(),
    storageCondition: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentMaintenanceRecord = defineObject({
  apiName: "EquipmentMaintenanceRecord",
  displayName: "Equipment Maintenance Record",
  pluralDisplayName: "Equipment Maintenance Records",
  description: "A scheduled or completed maintenance event for plant equipment such as cook lines, blast chillers, freezers, or packaging lines.",
  primaryKeyPropertyApiName: "maintenanceId",
  titlePropertyApiName: "maintenanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    maintenanceId: str(),
    equipmentName: str(),
    maintenanceType: str(),
    scheduledDate: ts(),
    completedDate: ts(),
    technicianId: str(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchContainsRawMaterial = defineLink({
  apiName: "batchContainsRawMaterial",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "rawMaterialLots",
      displayName: "rawMaterialLots",
      pluralDisplayName: "rawMaterialLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRawMaterialLot,
    metadata: {
      apiName: "productionBatch",
      displayName: "productionBatch",
      pluralDisplayName: "productionBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchHasProcessPhases = defineLink({
  apiName: "batchHasProcessPhases",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "processPhases",
      displayName: "processPhases",
      pluralDisplayName: "processPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessPhase,
    metadata: {
      apiName: "productionBatch",
      displayName: "productionBatch",
      pluralDisplayName: "productionBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkProcessPhaseMonitorsHaccp = defineLink({
  apiName: "processPhaseMonitorsHaccp",
  one: {
    object: objProcessPhase,
    metadata: {
      apiName: "haccpControlPoints",
      displayName: "haccpControlPoints",
      pluralDisplayName: "haccpControlPoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHaccpControlPoint,
    metadata: {
      apiName: "processPhase",
      displayName: "processPhase",
      pluralDisplayName: "processPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkProcessPhaseProducesPackaging = defineLink({
  apiName: "processPhaseProducesPackaging",
  one: {
    object: objProcessPhase,
    metadata: {
      apiName: "packagingUnits",
      displayName: "packagingUnits",
      pluralDisplayName: "packagingUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPackagingUnit,
    metadata: {
      apiName: "processPhase",
      displayName: "processPhase",
      pluralDisplayName: "processPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkEquipmentMaintainsProcessPhase = defineLink({
  apiName: "equipmentMaintainsProcessPhase",
  one: {
    object: objEquipmentMaintenanceRecord,
    metadata: {
      apiName: "maintainedPhases",
      displayName: "maintainedPhases",
      pluralDisplayName: "maintainedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessPhase,
    metadata: {
      apiName: "equipmentMaintenanceRecord",
      displayName: "equipmentMaintenanceRecord",
      pluralDisplayName: "equipmentMaintenanceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "maintenanceId",
});

export const actionLogProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "log-production-batch",
  displayName: "Log Production Batch",
  description: "Create a new production batch record with initial product code, recipe version, and planned quantity, setting status to intake.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    productCode: reqStr(),
    recipeVersion: reqStr(),
    plannedQuantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceBatchPhase = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "advance-batch-phase",
  displayName: "Advance Batch Phase",
  description: "Transition a production batch to the next process phase (prep → cook → chill/freeze → package → inspect), updating batch status accordingly.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    productCode: reqStr(),
    recipeVersion: reqStr(),
    plannedQuantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordHaccpMonitoring = defineCreateObjectAction({
  objectType: objHaccpControlPoint,
  apiName: "record-haccp-monitoring",
  displayName: "Record HACCP Monitoring",
  description: "Log a CCP monitoring event with measured value, compliance determination, and corrective action if needed.",
  status: "active",
  parameterConfiguration: {
    ccpId: reqStr(),
    hazardType: reqStr(),
    criticalLimit: reqStr(),
    measuredValue: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagPackagingDeviation = defineCreateObjectAction({
  objectType: objPackagingUnit,
  apiName: "flag-packaging-deviation",
  displayName: "Flag Packaging Deviation",
  description: "Mark a packaged unit as non-compliant due to seal-integrity failure or metal-detection alert, triggering rework or rejection.",
  status: "active",
  parameterConfiguration: {
    unitId: reqStr(),
    packagingMethod: reqStr(),
    sealIntegrityResult: reqStr(),
    metalDetectorResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentMaintenance = defineCreateObjectAction({
  objectType: objEquipmentMaintenanceRecord,
  apiName: "schedule-equipment-maintenance",
  displayName: "Schedule Equipment Maintenance",
  description: "Create a new maintenance record for plant equipment with type, scheduled date, and assigned technician.",
  status: "active",
  parameterConfiguration: {
    maintenanceId: reqStr(),
    equipmentName: reqStr(),
    maintenanceType: reqStr(),
    scheduledDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
