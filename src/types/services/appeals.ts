import type { IUser } from "./auth";

export type IAppealStatus = "new" | "in_progress" | "closed";

export interface IAppeal {
  id: number;
  number: number;
  last_message: string;
  status: IAppealStatus;
  tags: string[];
  priority: string;
  assigned_to: IUser | null;
  unread_messages: number;
  created_at: string;
  updated_at: string;
}
