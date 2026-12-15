export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-srb" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.srbmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Srb" as const;
export const ONTOLOGY_DISPLAY_NAME = "Serbia Public-Sector Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an already-incorporated operator navigating Serbian public-procurement and tax-registration obligations, covering PIB assignment, APR registration, and tender participation under Zakon o" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/srb-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorEntity": "entityId",
  "PibRegistration": "pibId",
  "AprRegistration": "aprEntryId",
  "ProcurementPhase": "phaseId",
  "TenderParticipation": "participationId",
  "ComplianceObligation": "obligationId"
} as const;
export const ACTION_BINDINGS = {
  "register-pib-for-operator": {
    "objectType": "PibRegistration",
    "primaryKey": "pibId"
  },
  "file-apr-registration": {
    "objectType": "AprRegistration",
    "primaryKey": "aprEntryId"
  },
  "submit-tender-bid": {
    "objectType": "TenderParticipation",
    "primaryKey": "participationId"
  },
  "advance-procurement-phase": {
    "objectType": "ProcurementPhase",
    "primaryKey": "phaseId"
  },
  "fulfill-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "obligationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
