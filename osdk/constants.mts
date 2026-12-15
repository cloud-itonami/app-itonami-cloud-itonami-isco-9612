export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9612" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-961-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.refusesorterfacilityscheduling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9612" as const;
export const ONTOLOGY_DISPLAY_NAME = "Refuse Sorting Facility Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 9612 (Refuse Sorters): a governor-gated actor manages crew scheduling, task assignment, supply coordination, and audit-ledger records for a recycling/sorting-facility practice." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/refuse-sorter-facility-scheduling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CrewMember": "entityId",
  "SortTask": "entityId",
  "FacilityShift": "entityId",
  "SupplyOrder": "entityId",
  "AuditLedgerEntry": "entityId",
  "SafetyIncident": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-facility-shift": {
    "objectType": "FacilityShift",
    "primaryKey": "entityId"
  },
  "assign-sort-task": {
    "objectType": "SortTask",
    "primaryKey": "entityId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "record-safety-incident": {
    "objectType": "SafetyIncident",
    "primaryKey": "entityId"
  },
  "escalate-to-human": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
