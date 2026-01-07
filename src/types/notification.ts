export type NotificationType =
  | "info"
  | "success"
  | "warning"
  | "error"
  | "appeal"
  | "chat"
  | "consultation"
  | "system"
  | "reminder";

export type NotificationPriority = "low" | "medium" | "high" | "urgent";

export interface INotification {
  id: number | string;
  type: NotificationType;
  priority?: NotificationPriority;
  title: string;
  message: string;
  description?: string;
  read: boolean;
  data?: Record<string, any>;
  actionUrl?: string;
  actionText?: string;
  icon?: string;
  avatar?: string;
  createdAt: string;
  readAt?: string;
  expiresAt?: string;
}

export interface INotificationSettings {
  enabled: boolean;
  sound: boolean;
  desktop: boolean;
  email: boolean;
  types?: {
    [key in NotificationType]?: boolean;
  };
}

export interface INotificationGroup {
  date: string;
  notifications: INotification[];
}

export interface INotificationFilter {
  type?: NotificationType | "all";
  read?: boolean;
  dateFrom?: string;
  dateTo?: string;
  priority?: NotificationPriority;
}

export interface INotificationAction {
  text: string;
  type?: "primary" | "success" | "warning" | "danger" | "info";
  url?: string;
  callback?: () => void;
}

