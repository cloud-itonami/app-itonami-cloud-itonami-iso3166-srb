import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OperatorEntity } from './OperatorEntity.js';
import type { ProcurementPhase } from './ProcurementPhase.js';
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

export namespace TenderParticipation {
  export type PropertyKeys =
    | 'bidAmount'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isQualified'
    | 'participationId'
    | 'submissionDate'
    | 'tenderReference'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly operatorEntity: $SingleLinkAccessor<OperatorEntity>;
    readonly phases: ProcurementPhase.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BidAmount'
     */
    readonly bidAmount: $PropType['double'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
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
     *   display name: 'IsQualified'
     */
    readonly isQualified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParticipationId'
     */
    readonly participationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SubmissionDate'
     */
    readonly submissionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TenderReference'
     */
    readonly tenderReference: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TenderParticipation, TenderParticipation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TenderParticipation.Props = keyof TenderParticipation.Props,
  > = $Osdk.Instance<TenderParticipation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TenderParticipation.Props = keyof TenderParticipation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TenderParticipation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TenderParticipation';
  primaryKeyApiName: 'participationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TenderParticipation.ObjectSet;
    props: TenderParticipation.Props;
    linksType: TenderParticipation.Links;
    strictProps: TenderParticipation.StrictProps;
    requiredProps: 'participationId';
    apiName: 'TenderParticipation';
    description: "A record of the operator entity's participation in a specific public tender published on the Portal javnih nabavki.";
    displayName: 'Tender Participation Record';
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
      operatorEntity: $ObjectMetadata.Link<OperatorEntity, false>;
      phases: $ObjectMetadata.Link<ProcurementPhase, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'participationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BidAmount'
       */
      bidAmount: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsQualified'
       */
      isQualified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParticipationId'
       */
      participationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmissionDate'
       */
      submissionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenderReference'
       */
      tenderReference: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.TenderParticipation';
    status: 'ACTIVE';
    titleProperty: 'participationId';
    type: 'object';
    visibility: undefined;
  };
}

export const TenderParticipation = {
  type: 'object',
  apiName: 'TenderParticipation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'participationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TenderParticipation',
  },
} satisfies TenderParticipation & { internalDoNotUseMetadata: { rid: string } } as TenderParticipation;
