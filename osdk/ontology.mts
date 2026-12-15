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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-srb under ADR-2608130100 and ADR-0093.",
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

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Operator Entity",
  pluralDisplayName: "Operator Entitys",
  description: "An already-incorporated legal entity seeking to enter Serbian public contracts, tracked through its APR registration and PIB tax-identification status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    jurisdictionCode: str(),
    incorporationDate: ts(),
    isNonResident: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPibRegistration = defineObject({
  apiName: "PibRegistration",
  displayName: "PIB Tax Registration",
  pluralDisplayName: "PIB Tax Registrations",
  description: "A PIB (Poreski identifikacioni broj) tax-identification record assigned by Poreska uprava, including to non-resident entities' permanent business units under Art. 26 ZPPPA.",
  primaryKeyPropertyApiName: "pibId",
  titlePropertyApiName: "pibId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pibId: str(),
    assignmentDate: ts(),
    status: str(),
    isPermanentBusinessUnit: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAprRegistration = defineObject({
  apiName: "AprRegistration",
  displayName: "APR Business Register Entry",
  pluralDisplayName: "APR Business Register Entrys",
  description: "A registration record in the Agencija za privredne registre unified business register for the operator entity.",
  primaryKeyPropertyApiName: "aprEntryId",
  titlePropertyApiName: "aprEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    aprEntryId: str(),
    registrationNumber: str(),
    registrationDate: ts(),
    activityCode: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementPhase = defineObject({
  apiName: "ProcurementPhase",
  displayName: "Procurement Phase",
  pluralDisplayName: "Procurement Phases",
  description: "A discrete phase in the public-procurement lifecycle governed by Zakon o javnim nabavkama (Sl. glasnik RS, br. 91/2019 i 92/2023), tracked through the Portal javnih nabavki.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    startDate: ts(),
    endDate: ts(),
    isCompleted: bool(),
    participationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTenderParticipation = defineObject({
  apiName: "TenderParticipation",
  displayName: "Tender Participation Record",
  pluralDisplayName: "Tender Participation Records",
  description: "A record of the operator entity's participation in a specific public tender published on the Portal javnih nabavki.",
  primaryKeyPropertyApiName: "participationId",
  titlePropertyApiName: "participationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    participationId: str(),
    tenderReference: str(),
    submissionDate: ts(),
    isQualified: bool(),
    bidAmount: dbl(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A statutory compliance obligation derived from Serbian legislation (ZPPPA, ZPPPA, ZPPPA) that the operator entity must satisfy.",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    legalBasis: str(),
    deadline: ts(),
    isFulfilled: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorHasPibRegistration = defineLink({
  apiName: "operatorHasPibRegistration",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "pibRegistrations",
      displayName: "pibRegistrations",
      pluralDisplayName: "pibRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPibRegistration,
    metadata: {
      apiName: "operatorEntity",
      displayName: "operatorEntity",
      pluralDisplayName: "operatorEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorHasAprRegistration = defineLink({
  apiName: "operatorHasAprRegistration",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "aprRegistrations",
      displayName: "aprRegistrations",
      pluralDisplayName: "aprRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAprRegistration,
    metadata: {
      apiName: "operatorEntity",
      displayName: "operatorEntity",
      pluralDisplayName: "operatorEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorParticipatesInTender = defineLink({
  apiName: "operatorParticipatesInTender",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "tenderParticipations",
      displayName: "tenderParticipations",
      pluralDisplayName: "tenderParticipations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTenderParticipation,
    metadata: {
      apiName: "operatorEntity",
      displayName: "operatorEntity",
      pluralDisplayName: "operatorEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTenderParticipationInvolvesPhase = defineLink({
  apiName: "tenderParticipationInvolvesPhase",
  one: {
    object: objTenderParticipation,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "tenderParticipation",
      displayName: "tenderParticipation",
      pluralDisplayName: "tenderParticipation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "participationId",
});

export const linkOperatorSubjectToObligation = defineLink({
  apiName: "operatorSubjectToObligation",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "complianceObligations",
      displayName: "complianceObligations",
      pluralDisplayName: "complianceObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "operatorEntity",
      displayName: "operatorEntity",
      pluralDisplayName: "operatorEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterPibForOperator = defineCreateObjectAction({
  objectType: objPibRegistration,
  apiName: "register-pib-for-operator",
  displayName: "Register PIB for Operator",
  description: "Initiate or record a PIB tax-identification assignment for an operator entity via Poreska uprava, including non-resident permanent business units under Art. 26 ZPPPA.",
  status: "active",
  parameterConfiguration: {
    pibId: reqStr(),
    assignmentDate: reqTs(),
    status: reqStr(),
    isPermanentBusinessUnit: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileAprRegistration = defineCreateObjectAction({
  objectType: objAprRegistration,
  apiName: "file-apr-registration",
  displayName: "File APR Registration",
  description: "Submit or update a business register entry with the Agencija za privredne registre for the operator entity.",
  status: "active",
  parameterConfiguration: {
    aprEntryId: reqStr(),
    registrationNumber: reqStr(),
    registrationDate: reqTs(),
    activityCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitTenderBid = defineCreateObjectAction({
  objectType: objTenderParticipation,
  apiName: "submit-tender-bid",
  displayName: "Submit Tender Bid",
  description: "Record the operator entity's bid submission for a public tender published on the Portal javnih nabavki.",
  status: "active",
  parameterConfiguration: {
    participationId: reqStr(),
    tenderReference: reqStr(),
    submissionDate: reqTs(),
    isQualified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProcurementPhase = defineCreateObjectAction({
  objectType: objProcurementPhase,
  apiName: "advance-procurement-phase",
  displayName: "Advance Procurement Phase",
  description: "Mark a procurement phase as completed and transition to the next phase in the tender lifecycle.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    startDate: reqTs(),
    endDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillComplianceObligation = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "fulfill-compliance-obligation",
  displayName: "Fulfill Compliance Obligation",
  description: "Record that a statutory compliance obligation has been satisfied and update its fulfillment status.",
  status: "active",
  parameterConfiguration: {
    obligationId: reqStr(),
    legalBasis: reqStr(),
    deadline: reqTs(),
    isFulfilled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
