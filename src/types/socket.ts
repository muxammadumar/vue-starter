import type { IMessage } from "./services/chat";
import type { IAppeal } from "./services/appeals";
import type { INotification } from "./notification";
import type { IConsultation } from "./consultation";

export type SocketEventType =
  | "connect"
  | "disconnect"
  | "error"
  | "message"
  | "appeal:new"
  | "appeal:update"
  | "appeal:assigned"
  | "appeal:closed"
  | "chat:message"
  | "chat:typing"
  | "chat:read"
  | "consultation:start"
  | "consultation:end"
  | "consultation:update"
  | "notification"
  | "user:online"
  | "user:offline"
  | "agent:status";

export interface ISocketEvent<T = any> {
  type: SocketEventType;
  data: T;
  timestamp: string;
  userId?: string;
}

export interface ISocketConfig {
  url: string;
  options?: {
    transports?: string[];
    autoConnect?: boolean;
    reconnection?: boolean;
    reconnectionAttempts?: number;
    reconnectionDelay?: number;
    timeout?: number;
  };
}

export interface ISocketConnection {
  id: string;
  connected: boolean;
  connecting: boolean;
  disconnected: boolean;
  error?: Error;
}

// Event payload types
export interface IMessageEvent {
  message: IMessage;
  appealId?: number;
  consultationId?: number;
}

export interface IAppealEvent {
  appeal: IAppeal;
  action: "created" | "updated" | "assigned" | "closed" | "reopened";
}

export interface IConsultationEvent {
  consultation: IConsultation;
  action: "started" | "ended" | "updated" | "transferred";
}

export interface ITypingEvent {
  userId: string;
  userName: string;
  appealId?: number;
  consultationId?: number;
  isTyping: boolean;
}

export interface IUserStatusEvent {
  userId: string;
  status: "online" | "offline" | "away" | "busy";
  lastSeen?: string;
}

export interface IAgentStatusEvent {
  agentId: string;
  status: "active" | "inactive" | "on_break" | "offline" | "busy";
  availability: "available" | "unavailable" | "in_consultation" | "on_break";
}

export interface IReadReceiptEvent {
  messageId: string | number;
  userId: string;
  appealId?: number;
  consultationId?: number;
  readAt: string;
}

// Socket callbacks
export type SocketCallback<T = any> = (data: T) => void;
export type SocketErrorCallback = (error: Error) => void;

export interface ISocketEmitter {
  emit: <T = any>(event: SocketEventType, data?: T) => void;
  on: <T = any>(event: SocketEventType, callback: SocketCallback<T>) => void;
  off: (event: SocketEventType, callback?: SocketCallback) => void;
  once: <T = any>(event: SocketEventType, callback: SocketCallback<T>) => void;
}

