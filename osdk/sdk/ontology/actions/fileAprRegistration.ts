import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileAprRegistration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activityCode: {
      displayName: 'ActivityCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    aprEntryId: {
      displayName: 'AprEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registrationNumber: {
      displayName: 'RegistrationNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Submit or update a business register entry with the Agencija za privredne registre for the operator entity.
   */
  export interface Params {
    readonly activityCode: ActionParam.PrimitiveType<'string'>;

    readonly aprEntryId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly registrationNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit or update a business register entry with the Agencija za privredne registre for the operator entity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileAprRegistration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileAprRegistration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit or update a business register entry with the Agencija za privredne registre for the operator entity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} activityCode
 * @param {ActionParam.PrimitiveType<"string">} aprEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} registrationNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileAprRegistration extends ActionDefinition<fileAprRegistration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileAprRegistration';
    description: 'Submit or update a business register entry with the Agencija za privredne registre for the operator entity.';
    displayName: 'File APR Registration';
    modifiedEntities: {
      AprRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: fileAprRegistration.ParamsDefinition;
    rid: 'ri.action.file-apr-registration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-apr-registration';

    signatures: fileAprRegistration.Signatures;
  };
  apiName: 'fileAprRegistration';
  type: 'action';
  unsanitizedApiName: 'file-apr-registration';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileAprRegistration: fileAprRegistration = {
  apiName: 'fileAprRegistration',
  type: 'action',
  unsanitizedApiName: 'file-apr-registration',
  osdkMetadata: $osdkMetadata,
};
