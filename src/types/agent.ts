import type { IUser, UserRole } from "./services/auth";
import type { ITimestamps } from "./utils";

export type AgentStatus =
  | "active"
  | "inactive"
  | "on_break"
  | "offline"
  | "busy";

export type AgentAvailability =
  | "available"
  | "unavailable"
  | "in_consultation"
  | "on_break";

export interface IAgent extends IUser {
  status: AgentStatus;
  availability: AgentAvailability;
  department?: string;
  specialization?: string[];
  rating?: number;
  totalConsultations?: number;
  activeConsultations?: number;
  languages?: string[];
  workingHours?: IWorkingHours;
  lastActive?: string;
}

export interface IWorkingHours {
  monday?: ITimeSlot[];
  tuesday?: ITimeSlot[];
  wednesday?: ITimeSlot[];
  thursday?: ITimeSlot[];
  friday?: ITimeSlot[];
  saturday?: ITimeSlot[];
  sunday?: ITimeSlot[];
}

export interface ITimeSlot {
  start: string; // HH:mm format
  end: string; // HH:mm format
}

export interface IAgentPerformance extends ITimestamps {
  agentId: string;
  totalConsultations: number;
  completedConsultations: number;
  averageRating: number;
  averageDuration: number; // in minutes
  responseTime: number; // in seconds
  resolutionRate: number; // percentage
  period: {
    start: string;
    end: string;
  };
}

export interface IAgentAssignment {
  agentId: string;
  appealId: number;
  assignedAt: string;
  assignedBy: string;
  status: "assigned" | "accepted" | "declined" | "completed";
}

export interface IDepartment {
  id: string;
  name: string;
  description?: string;
  agents: IAgent[];
  leadId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ITeam {
  id: string;
  name: string;
  description?: string;
  departmentId: string;
  members: IAgent[];
  leadId: string;
  createdAt: string;
  updatedAt: string;
}

