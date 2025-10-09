export interface ILoginPayload {
  email: string;
  password: string;
}

export interface IUser {
  id: string;
  email: string;
  role: UserRole;
  avatar: string;
}

export interface ILoginResponse {
  user: IUser;
  token: string;
}

export type UserRole = "admin" | "moderator" | "user";
