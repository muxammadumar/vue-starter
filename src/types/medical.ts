import type { IUser } from "./services/auth";
import type { ITimestamps } from "./utils";

export type BloodType = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-";
export type Gender = "male" | "female" | "other";
export type Severity = "low" | "medium" | "high" | "critical";

export interface IVitalSigns {
  temperature?: number; // Celsius
  bloodPressure?: {
    systolic: number;
    diastolic: number;
  };
  heartRate?: number; // bpm
  respiratoryRate?: number; // breaths per minute
  oxygenSaturation?: number; // percentage
  weight?: number; // kg
  height?: number; // cm
  bmi?: number;
  measuredAt: string;
}

export interface IMedicalRecord extends ITimestamps {
  id: number | string;
  patientId: number | string;
  type: "consultation" | "examination" | "prescription" | "lab_result" | "imaging" | "note";
  title: string;
  description?: string;
  diagnosis?: string;
  treatment?: string;
  attachments?: IAttachment[];
  doctorId: string;
  doctor?: IUser;
  vitalSigns?: IVitalSigns;
  tags?: string[];
  status: "draft" | "final" | "amended" | "cancelled";
}

export interface IAttachment {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
  uploadedAt: string;
  uploadedBy: string;
}

export interface IMedication {
  id: number | string;
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
  sideEffects?: string[];
  prescribedBy: string;
  prescribedAt: string;
  startDate: string;
  endDate?: string;
  active: boolean;
}

export interface IAllergy {
  id: number | string;
  allergen: string;
  type: "drug" | "food" | "environmental" | "other";
  reaction: string;
  severity: Severity;
  diagnosedAt?: string;
  notes?: string;
}

export interface ICondition {
  id: number | string;
  name: string;
  type: "chronic" | "acute" | "resolved";
  diagnosedAt: string;
  resolvedAt?: string;
  severity: Severity;
  treatment?: string;
  notes?: string;
}

export interface ISurgery {
  id: number | string;
  name: string;
  date: string;
  hospital?: string;
  surgeon?: string;
  complications?: string;
  notes?: string;
}

export interface ILabResult {
  id: number | string;
  testName: string;
  testDate: string;
  result: string;
  unit?: string;
  referenceRange?: string;
  status: "normal" | "abnormal" | "critical";
  notes?: string;
  attachments?: IAttachment[];
}

export interface IPrescription extends ITimestamps {
  id: number | string;
  consultationId: number | string;
  patientId: number | string;
  doctorId: string;
  medications: IMedication[];
  diagnosis: string;
  instructions?: string;
  validUntil?: string;
  status: "active" | "completed" | "cancelled";
}

export interface IPatientProfile {
  id: number | string;
  personalInfo: {
    fullName: string;
    dateOfBirth: string;
    age: number;
    gender: Gender;
    bloodType?: BloodType;
    phone: string;
    email?: string;
    address?: string;
    emergencyContact?: {
      name: string;
      relationship: string;
      phone: string;
    };
  };
  medicalHistory: {
    allergies: IAllergy[];
    conditions: ICondition[];
    medications: IMedication[];
    surgeries: ISurgery[];
    familyHistory?: string[];
    lifestyle?: {
      smoking?: boolean;
      alcohol?: boolean;
      exercise?: string;
      diet?: string;
    };
  };
  currentVitals?: IVitalSigns;
  records: IMedicalRecord[];
  lastVisit?: string;
  nextAppointment?: string;
}

