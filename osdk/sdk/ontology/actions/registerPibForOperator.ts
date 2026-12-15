import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPibForOperator {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignmentDate: {
      displayName: 'AssignmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isPermanentBusinessUnit: {
      displayName: 'IsPermanentBusinessUnit';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    pibId: {
      displayName: 'PibId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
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
   * Initiate or record a PIB tax-identification assignment for an operator entity via Poreska uprava, including non-resident permanent business units under Art. 26 ZPPPA.
   */
  export interface Params {
    readonly assignmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPermanentBusinessUnit: ActionParam.PrimitiveType<'boolean'>;

    readonly pibId: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate or record a PIB tax-identification assignment for an operator entity via Poreska uprava, including non-resident permanent business units under Art. 26 ZPPPA.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPibForOperator.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPibForOperator.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate or record a PIB tax-identification assignment for an operator entity via Poreska uprava, including non-resident permanent business units under Art. 26 ZPPPA.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assignmentDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isPermanentBusinessUnit
 * @param {ActionParam.PrimitiveType<"string">} pibId
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerPibForOperator extends ActionDefinition<registerPibForOperator.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPibForOperator';
    description: 'Initiate or record a PIB tax-identification assignment for an operator entity via Poreska uprava, including non-resident permanent business units under Art. 26 ZPPPA.';
    displayName: 'Register PIB for Operator';
    modifiedEntities: {
      PibRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPibForOperator.ParamsDefinition;
    rid: 'ri.action.register-pib-for-operator';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-pib-for-operator';

    signatures: registerPibForOperator.Signatures;
  };
  apiName: 'registerPibForOperator';
  type: 'action';
  unsanitizedApiName: 'register-pib-for-operator';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPibForOperator: registerPibForOperator = {
  apiName: 'registerPibForOperator',
  type: 'action',
  unsanitizedApiName: 'register-pib-for-operator',
  osdkMetadata: $osdkMetadata,
};
