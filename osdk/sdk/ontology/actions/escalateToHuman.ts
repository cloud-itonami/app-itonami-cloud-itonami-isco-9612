import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateToHuman {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorState: {
      displayName: 'ActorState';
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
    decisionHash: {
      displayName: 'DecisionHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
      nullable: false;
      type: 'string';
    };
    escalationFlag: {
      displayName: 'EscalationFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    eventCode: {
      displayName: 'EventCode';
      multiplicity: false;
      nullable: false;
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
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Flags an AuditLedgerEntry for human-in-the-loop review per the :request-approval actor state transition.
   */
  export interface Params {
    readonly actorState: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionHash: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly escalationFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly eventCode: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags an AuditLedgerEntry for human-in-the-loop review per the :request-approval actor state transition.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateToHuman.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateToHuman.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags an AuditLedgerEntry for human-in-the-loop review per the :request-approval actor state transition.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorState
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionHash
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} [escalationFlag]
 * @param {ActionParam.PrimitiveType<"string">} eventCode
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateToHuman extends ActionDefinition<escalateToHuman.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateToHuman';
    description: 'Flags an AuditLedgerEntry for human-in-the-loop review per the :request-approval actor state transition.';
    displayName: 'Escalate to Human Review';
    modifiedEntities: {
      AuditLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateToHuman.ParamsDefinition;
    rid: 'ri.action.escalate-to-human';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-to-human';

    signatures: escalateToHuman.Signatures;
  };
  apiName: 'escalateToHuman';
  type: 'action';
  unsanitizedApiName: 'escalate-to-human';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateToHuman: escalateToHuman = {
  apiName: 'escalateToHuman',
  type: 'action',
  unsanitizedApiName: 'escalate-to-human',
  osdkMetadata: $osdkMetadata,
};
