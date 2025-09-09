export interface LoginRequest {
  email: string
  password: string
}

export interface AuthUser {
  id: string
  email: string
  role: UserRole
  // permissions: Permission[]
}

export type UserRole = 'admin' | 'moderator' | 'user'