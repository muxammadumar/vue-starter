export interface ILoginRequest {
  email: string;
  password: string;
}

export interface IForgotPasswordRequest {
  email: string
}

export interface IChangePasswordRequest {
  password: string,
  password_confirmation: string
}
