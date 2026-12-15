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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7534 under ADR-2608130100 and ADR-0093.",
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

export const objWorkshopCrew = defineObject({
  apiName: "WorkshopCrew",
  displayName: "Workshop Crew",
  pluralDisplayName: "Workshop Crews",
  description: "A registered crew of upholsterers and related workers (ISCO-08 7534) operating under the scheduling coordination actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    memberCount: int(),
    activeStatus: bool(),
    lastRosterUpdate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkshopTask = defineObject({
  apiName: "WorkshopTask",
  displayName: "Workshop Task",
  pluralDisplayName: "Workshop Tasks",
  description: "A scheduled upholstery task assigned to a crew, covering cutting, padding, stapling, or finishing operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskTitle: str(),
    estimatedHours: dbl(),
    hazardLevel: str(),
    completionTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A procurement or logistics order for padding, foam, fabric, or hardware materials used in upholstery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialCategory: str(),
    quantityOrdered: int(),
    deliveryStatus: str(),
    orderPlacedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHazardReport = defineObject({
  apiName: "HazardReport",
  displayName: "Hazard Report",
  pluralDisplayName: "Hazard Reports",
  description: "A safety incident or near-miss report covering hand-tool or material-handling hazards per ISCO-08 7534 scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hazardType: str(),
    severityScore: dbl(),
    reportedAt: ts(),
    resolvedFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCraftContinuityRecord = defineObject({
  apiName: "CraftContinuityRecord",
  displayName: "Craft Continuity Record",
  pluralDisplayName: "Craft Continuity Records",
  description: "A record tracking skill transfer, mentorship, and craft-knowledge preservation across crew members.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skillCategory: str(),
    mentorId: str(),
    menteeId: str(),
    lastSessionAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A governance policy enforced by the UpholCoordGovernor to gate actor actions and ensure compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    enforcementLevel: str(),
    isActive: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrewAssignedTasks = defineLink({
  apiName: "crewAssignedTasks",
  one: {
    object: objWorkshopCrew,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkshopTask,
    metadata: {
      apiName: "assignedCrew",
      displayName: "assignedCrew",
      pluralDisplayName: "assignedCrew",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskRequiresSupply = defineLink({
  apiName: "taskRequiresSupply",
  one: {
    object: objWorkshopTask,
    metadata: {
      apiName: "requiredSupplyOrders",
      displayName: "requiredSupplyOrders",
      pluralDisplayName: "requiredSupplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "supplyForTask",
      displayName: "supplyForTask",
      pluralDisplayName: "supplyForTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHazardLinkedToTask = defineLink({
  apiName: "hazardLinkedToTask",
  one: {
    object: objHazardReport,
    metadata: {
      apiName: "relatedTasks",
      displayName: "relatedTasks",
      pluralDisplayName: "relatedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkshopTask,
    metadata: {
      apiName: "hazardSourceTask",
      displayName: "hazardSourceTask",
      pluralDisplayName: "hazardSourceTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMentorshipBetweenCrew = defineLink({
  apiName: "mentorshipBetweenCrew",
  one: {
    object: objCraftContinuityRecord,
    metadata: {
      apiName: "mentorshipRecords",
      displayName: "mentorshipRecords",
      pluralDisplayName: "mentorshipRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkshopCrew,
    metadata: {
      apiName: "crewMember",
      displayName: "crewMember",
      pluralDisplayName: "crewMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyGovernsCrew = defineLink({
  apiName: "policyGovernsCrew",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "governedCrews",
      displayName: "governedCrews",
      pluralDisplayName: "governedCrews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkshopCrew,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssignTaskToCrew = defineCreateObjectAction({
  objectType: objWorkshopTask,
  apiName: "assign-task-to-crew",
  displayName: "Assign Task to Crew",
  description: "Assigns a workshop task to a specific crew and updates the task's scheduling status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskTitle: reqStr(),
    estimatedHours: reqDbl(),
    hazardLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileHazardReport = defineCreateObjectAction({
  objectType: objHazardReport,
  apiName: "file-hazard-report",
  displayName: "File Hazard Report",
  description: "Creates a new hazard report for a hand-tool or material-handling incident and links it to the relevant task.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hazardType: reqStr(),
    severityScore: reqDbl(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "approve-supply-order",
  displayName: "Approve Supply Order",
  description: "Approves a pending supply order and transitions its delivery status to confirmed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialCategory: reqStr(),
    quantityOrdered: reqInt(),
    deliveryStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordMentorshipSession = defineCreateObjectAction({
  objectType: objCraftContinuityRecord,
  apiName: "record-mentorship-session",
  displayName: "Record Mentorship Session",
  description: "Logs a craft-continuity mentoring session between two crew members.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    skillCategory: reqStr(),
    mentorId: reqStr(),
    menteeId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionToggleGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "toggle-governor-policy",
  displayName: "Toggle Governor Policy",
  description: "Enables or disables a governor policy enforcement gate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    enforcementLevel: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
