export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7224" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-722-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.metalpolishingworkshopscheduling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7224" as const;
export const ONTOLOGY_DISPLAY_NAME = "Metal Polishing Workshop Scheduling Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 7224 metal polishing, wheel grinding, and tool sharpening workshop scheduling and supply-coordination practice governed by a governor-gated actor." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/metal-polishing-workshop-scheduling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorkshopCrew": "entityId",
  "PolishingTask": "entityId",
  "SupplyOrder": "entityId",
  "GovernorDecision": "entityId",
  "AuditLedgerEntry": "entityId",
  "AdvisorRecommendation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-workshop-crew": {
    "objectType": "WorkshopCrew",
    "primaryKey": "entityId"
  },
  "schedule-polishing-task": {
    "objectType": "PolishingTask",
    "primaryKey": "entityId"
  },
  "submit-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "generate-advisor-recommendation": {
    "objectType": "AdvisorRecommendation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
