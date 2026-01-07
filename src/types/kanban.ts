import type { IAppeal, IAppealStatus } from "./services/appeals";

export interface IKanbanColumn {
  title: string;
  items: IAppeal[];
  className: string;
  status?: IAppealStatus;
}

export interface IKanbanItem extends IAppeal {
  // Additional kanban-specific properties if needed
}

export interface IKanbanConfig {
  columns: IKanbanColumn[];
  allowDrag?: boolean;
  allowDrop?: boolean;
}

