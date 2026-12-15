export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1075" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-107-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.preparedmealsdishesmanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1075" as const;
export const ONTOLOGY_DISPLAY_NAME = "Prepared Meals & Dishes Manufacturing Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous, HACCP-compliant coordination of prepared-meal and ready-dish plant operations from raw-material intake through cook-chill/cook-freeze processing, packaging, inspection, and fi" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/prepared-meals-dishes-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "RawMaterialLot": "lotId",
  "ProcessPhase": "phaseId",
  "HaccpControlPoint": "ccpId",
  "PackagingUnit": "unitId",
  "EquipmentMaintenanceRecord": "maintenanceId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "advance-batch-phase": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "record-haccp-monitoring": {
    "objectType": "HaccpControlPoint",
    "primaryKey": "ccpId"
  },
  "flag-packaging-deviation": {
    "objectType": "PackagingUnit",
    "primaryKey": "unitId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "EquipmentMaintenanceRecord",
    "primaryKey": "maintenanceId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
