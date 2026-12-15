import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordMentorshipSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    lastSessionAt: {
      displayName: 'LastSessionAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    menteeId: {
      displayName: 'MenteeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    mentorId: {
      displayName: 'MentorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    skillCategory: {
      displayName: 'SkillCategory';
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
   * Logs a craft-continuity mentoring session between two crew members.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastSessionAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly menteeId: ActionParam.PrimitiveType<'string'>;

    readonly mentorId: ActionParam.PrimitiveType<'string'>;

    readonly skillCategory: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a craft-continuity mentoring session between two crew members.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordMentorshipSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordMentorshipSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a craft-continuity mentoring session between two crew members.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSessionAt]
 * @param {ActionParam.PrimitiveType<"string">} menteeId
 * @param {ActionParam.PrimitiveType<"string">} mentorId
 * @param {ActionParam.PrimitiveType<"string">} skillCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordMentorshipSession extends ActionDefinition<recordMentorshipSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordMentorshipSession';
    description: 'Logs a craft-continuity mentoring session between two crew members.';
    displayName: 'Record Mentorship Session';
    modifiedEntities: {
      CraftContinuityRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordMentorshipSession.ParamsDefinition;
    rid: 'ri.action.record-mentorship-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-mentorship-session';

    signatures: recordMentorshipSession.Signatures;
  };
  apiName: 'recordMentorshipSession';
  type: 'action';
  unsanitizedApiName: 'record-mentorship-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordMentorshipSession: recordMentorshipSession = {
  apiName: 'recordMentorshipSession',
  type: 'action',
  unsanitizedApiName: 'record-mentorship-session',
  osdkMetadata: $osdkMetadata,
};
