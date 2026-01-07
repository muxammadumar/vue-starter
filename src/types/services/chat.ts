export type MessageType = "text" | "image" | "file" | "audio" | "video";
export type MessageSender = "me" | "notme";
export type MessageStatus = "sending" | "sent" | "delivered" | "read" | "failed";

export interface IMessage {
  id: number | string;
  type: MessageType;
  sender: MessageSender;
  message?: string;
  image?: string;
  placeholder?: string;
  file?: string;
  fileName?: string;
  audio?: string;
  video?: string;
  createdAt: string;
  updatedAt?: string;
  status?: MessageStatus;
}

export interface IMessageGroup {
  [dateKey: string]: IMessage[];
}

export interface IChatUser {
  id: number | string;
  name: string;
  avatar?: string;
  online?: boolean;
  lastSeen?: string;
}

export interface IChat {
  id: number | string;
  user: IChatUser;
  messages: IMessage[];
  unreadCount?: number;
  lastMessage?: IMessage;
  createdAt: string;
  updatedAt: string;
}

