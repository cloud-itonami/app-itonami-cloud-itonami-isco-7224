import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateAdvisorRecommendation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adoptedFlag: {
      displayName: 'AdoptedFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    advisorModelVersion: {
      displayName: 'AdvisorModelVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recommendationText: {
      displayName: 'RecommendationText';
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
   * Produces a new recommendation from the MetalPolisherAdvisor for downstream governance review.
   */
  export interface Params {
    readonly adoptedFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly advisorModelVersion: ActionParam.PrimitiveType<'string'>;

    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly recommendationText: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces a new recommendation from the MetalPolisherAdvisor for downstream governance review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateAdvisorRecommendation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateAdvisorRecommendation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produces a new recommendation from the MetalPolisherAdvisor for downstream governance review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [adoptedFlag]
 * @param {ActionParam.PrimitiveType<"string">} advisorModelVersion
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} recommendationText
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateAdvisorRecommendation extends ActionDefinition<generateAdvisorRecommendation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateAdvisorRecommendation';
    description: 'Produces a new recommendation from the MetalPolisherAdvisor for downstream governance review.';
    displayName: 'Generate Advisor Recommendation';
    modifiedEntities: {
      AdvisorRecommendation: {
        created: true;
        modified: false;
      };
    };
    parameters: generateAdvisorRecommendation.ParamsDefinition;
    rid: 'ri.action.generate-advisor-recommendation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-advisor-recommendation';

    signatures: generateAdvisorRecommendation.Signatures;
  };
  apiName: 'generateAdvisorRecommendation';
  type: 'action';
  unsanitizedApiName: 'generate-advisor-recommendation';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateAdvisorRecommendation: generateAdvisorRecommendation = {
  apiName: 'generateAdvisorRecommendation',
  type: 'action',
  unsanitizedApiName: 'generate-advisor-recommendation',
  osdkMetadata: $osdkMetadata,
};
