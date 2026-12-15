import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignSortTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedFlag: {
      displayName: 'CompletedFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
      nullable: false;
      type: 'string';
    };
    estimatedDurationMin: {
      displayName: 'EstimatedDurationMin';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    hazardLevel: {
      displayName: 'HazardLevel';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    materialStream: {
      displayName: 'MaterialStream';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taskCode: {
      displayName: 'TaskCode';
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
   * Assigns a SortTask to a CrewMember and validates certification level against hazardLevel.
   */
  export interface Params {
    readonly completedFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedDurationMin: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardLevel?: ActionParam.PrimitiveType<'double'> | null;

    readonly materialStream: ActionParam.PrimitiveType<'string'>;

    readonly taskCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a SortTask to a CrewMember and validates certification level against hazardLevel.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignSortTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignSortTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a SortTask to a CrewMember and validates certification level against hazardLevel.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [completedFlag]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} estimatedDurationMin
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [hazardLevel]
 * @param {ActionParam.PrimitiveType<"string">} materialStream
 * @param {ActionParam.PrimitiveType<"string">} taskCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignSortTask extends ActionDefinition<assignSortTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignSortTask';
    description: 'Assigns a SortTask to a CrewMember and validates certification level against hazardLevel.';
    displayName: 'Assign Sort Task';
    modifiedEntities: {
      SortTask: {
        created: true;
        modified: false;
      };
    };
    parameters: assignSortTask.ParamsDefinition;
    rid: 'ri.action.assign-sort-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-sort-task';

    signatures: assignSortTask.Signatures;
  };
  apiName: 'assignSortTask';
  type: 'action';
  unsanitizedApiName: 'assign-sort-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignSortTask: assignSortTask = {
  apiName: 'assignSortTask',
  type: 'action',
  unsanitizedApiName: 'assign-sort-task',
  osdkMetadata: $osdkMetadata,
};
