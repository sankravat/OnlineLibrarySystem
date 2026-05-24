export interface LoginModel {
  username: string;
  password?: string; // Optional for security/clearing purposes if needed
}

export interface RegisterModel {
  username: string;
  email: string;
  fullName: string;
  password?: string;
  confirmPassword?: string;
}

export interface AuthResponseModel {
  isSuccess: boolean;
  message: string;
  token?: string;
  expiration?: string; // ISO date string from backend
  username?: string;
  fullName?: string;
  role?: string;
}
