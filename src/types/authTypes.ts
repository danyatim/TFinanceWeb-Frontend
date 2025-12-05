
export interface User {
    username: string;
    email: string;
}

export interface LoginRequest {
    login: string;
    password: string;
}

export interface RegisterRequest {
    login: string;
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export interface LoginResponse {
    message: string;
    user?: User;
}

export interface RegisterResponse {
    message: string;
}

export interface LogoutResponse {
    message: string;
}

export interface VerifyUserResponse {
    message: string;
    user: User;
}

export interface ApiError {
    message: string;
}