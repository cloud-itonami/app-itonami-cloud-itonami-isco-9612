import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CrewMember } from './CrewMember.js';
import type { SupplyOrder } from './SupplyOrder.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace FacilityShift {
  export type PropertyKeys =
    | 'createdAt'
    | 'crewCapacity'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'facilityZone'
    | 'governanceStatus'
    | 'governorApproval'
    | 'lastModified'
    | 'shiftDate'
    | 'shiftDurationHrs'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly ledgerEntries: $SingleLinkAccessor<AuditLedgerEntry>;
    readonly shiftCrewMembers: CrewMember.ObjectSet;
    readonly shiftSupplyOrders: SupplyOrder.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CrewCapacity'
     */
    readonly crewCapacity: $PropType['integer'] | undefined;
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
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FacilityZone'
     */
    readonly facilityZone: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorApproval'
     */
    readonly governorApproval: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastModified'
     */
    readonly lastModified: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShiftDate'
     */
    readonly shiftDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShiftDurationHrs'
     */
    readonly shiftDurationHrs: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FacilityShift, FacilityShift.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FacilityShift.Props = keyof FacilityShift.Props,
  > = $Osdk.Instance<FacilityShift, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FacilityShift.Props = keyof FacilityShift.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FacilityShift extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FacilityShift';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FacilityShift.ObjectSet;
    props: FacilityShift.Props;
    linksType: FacilityShift.Links;
    strictProps: FacilityShift.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FacilityShift';
    description: 'A scheduled operating shift at a refuse-sorting facility, governed by the RefuseSorterGovernor.';
    displayName: 'Facility Shift';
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
      ledgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, false>;
      shiftCrewMembers: $ObjectMetadata.Link<CrewMember, true>;
      shiftSupplyOrders: $ObjectMetadata.Link<SupplyOrder, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CrewCapacity'
       */
      crewCapacity: $PropertyDef<'integer', 'nullable', 'single'>;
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
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FacilityZone'
       */
      facilityZone: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorApproval'
       */
      governorApproval: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastModified'
       */
      lastModified: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShiftDate'
       */
      shiftDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShiftDurationHrs'
       */
      shiftDurationHrs: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.FacilityShift';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FacilityShift = {
  type: 'object',
  apiName: 'FacilityShift',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FacilityShift',
  },
} satisfies FacilityShift & { internalDoNotUseMetadata: { rid: string } } as FacilityShift;
