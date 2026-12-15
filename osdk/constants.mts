export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7534" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-753-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.upholsteryworkshopschedulinglogistics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7534" as const;
export const ONTOLOGY_DISPLAY_NAME = "Upholstery Workshop Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an ISCO-08 7534 upholstery workshop scheduling and supply-coordination practice governed by a governor-gated actor with hazard reporting and craft-continuity tracking." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/upholstery-workshop-scheduling-logistics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorkshopCrew": "entityId",
  "WorkshopTask": "entityId",
  "SupplyOrder": "entityId",
  "HazardReport": "entityId",
  "CraftContinuityRecord": "entityId",
  "GovernorPolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-task-to-crew": {
    "objectType": "WorkshopTask",
    "primaryKey": "entityId"
  },
  "file-hazard-report": {
    "objectType": "HazardReport",
    "primaryKey": "entityId"
  },
  "approve-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "record-mentorship-session": {
    "objectType": "CraftContinuityRecord",
    "primaryKey": "entityId"
  },
  "toggle-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
