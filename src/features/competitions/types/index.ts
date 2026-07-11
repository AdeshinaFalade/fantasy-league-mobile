export type GroupRole = 'ADMIN' | 'PARTICIPANT';
export type EventStatus = 'OPEN' | 'CLOSED' | 'SCORING' | 'COMPLETED';
export type RuleCondition = 'GT' | 'LT' | 'EQ' | 'GTE' | 'LTE' | 'NEQ';
export type PredictionStatus = 'SUBMITTED' | 'SCORED' | 'REJECTED';

export interface UserSummary {
  id: string;
  email: string;
  name: string;
  image?: string | null;
  role: string;
}

export interface Group {
  id: string;
  name: string;
  inviteCode: string;
  settings: Record<string, unknown>;
  createdById: string;
  createdAt: string;
  updatedAt: string;
  createdBy?: UserSummary;
  members?: GroupMember[];
  role?: GroupRole | null; // Extracted role of current user
}

export interface GroupMember {
  id: string;
  groupId: string;
  userId: string;
  role: GroupRole;
  permissions: Record<string, unknown>;
  joinedAt: string;
  updatedAt: string;
  user?: UserSummary;
  group?: Group;
}

export interface Rule {
  id: string;
  eventId: string;
  createdById: string;
  player: string;
  metric: string;
  condition: RuleCondition;
  threshold: string;
  score: number;
  createdAt: string;
  updatedAt: string;
}

export interface Event {
  id: string;
  groupId: string;
  createdById: string;
  name: string;
  description?: string | null;
  status: EventStatus;
  startsAt?: string | null;
  endsAt?: string | null;
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  createdBy?: UserSummary;
  rules?: Rule[];
  results?: any[];
}

export interface Prediction {
  id: string;
  eventId: string;
  groupId: string;
  userId: string;
  selections: Array<{ ruleId: string; value: boolean }>;
  status: PredictionStatus;
  submittedAt: string;
  createdAt: string;
  updatedAt: string;
  user?: UserSummary;
}

// DTOs
export interface CreateGroupDto {
  name: string;
}

export interface JoinGroupDto {
  inviteCode: string;
}

export interface CreatePredictionDto {
  eventId: string;
  groupId: string;
  selections: Array<{ ruleId: string; value: boolean }>;
}
