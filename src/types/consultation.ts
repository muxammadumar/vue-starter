import type { IUser } from "./services/auth";

export type ConsultationStatus =
  | "active"
  | "searching"
  | "offline"
  | "on_break"
  | "conclusion"
  | "completed"
  | "cancelled";

export interface IPatient {
  id: number | string;
  fullName: string;
  age: number;
  gender: "male" | "female" | "other";
  region?: string;
  city?: string;
  phone?: string;
  email?: string;
  avatar?: string;
}

export interface ISymptom {
  id: number | string;
  name: string;
  description?: string;
  severity?: "low" | "medium" | "high" | "critical";
  duration?: string;
  createdAt: string;
}

export interface IConsultationActivity {
  id: number | string;
  type: "symptom" | "consultation" | "note" | "prescription" | "referral";
  title: string;
  description?: string;
  data?: any;
  createdAt: string;
  createdBy: IUser;
}

export interface IConsultation {
  id: number | string;
  patient: IPatient;
  doctor: IUser;
  status: ConsultationStatus;
  symptoms: ISymptom[];
  activities: IConsultationActivity[];
  diagnosis?: string;
  prescription?: string;
  notes?: string;
  startedAt: string;
  completedAt?: string;
  duration?: number; // in minutes
  rating?: number;
  feedback?: string;
}

export interface IConclusion {
  consultationId: number | string;
  diagnosis: string;
  prescription?: string;
  recommendations?: string;
  followUp?: string;
  notes?: string;
  attachments?: string[];
  createdAt: string;
  updatedAt?: string;
}

export interface IMedicalHistory {
  id: number | string;
  patientId: number | string;
  consultations: IConsultation[];
  allergies?: string[];
  medications?: string[];
  conditions?: string[];
  surgeries?: string[];
  familyHistory?: string[];
  lastUpdated: string;
}

