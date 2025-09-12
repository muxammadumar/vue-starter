// export interface ILoginRequest {
//   email: string
//   password: string
// }
export interface IUser {
  id: string
  email: string
  role: UserRole
  // permissions: Permission[]
}

export type UserRole = 'admin' | 'moderator' | 'user'