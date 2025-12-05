import { apiRequest } from "@/api/client.ts";
import type {
    LoginRequest,
    LoginResponse,
    RegisterResponse,
    RegisterRequest,
    LogoutResponse,
    VerifyUserResponse
} from "@/types/authTypes.ts";

export const authApi = {
    async login(credentials: LoginRequest): Promise<LoginResponse> {
        return apiRequest<LoginResponse>('/api/auth/login', {
            method: 'POST',
            body: JSON.stringify(credentials),
        });
    },

    async register(credentials: RegisterRequest): Promise<RegisterResponse> {
        return apiRequest<RegisterResponse>('/api/auth/register', {
            method: 'POST',
            body: JSON.stringify(credentials),
        })
    },

    async logout(): Promise<LogoutResponse> {
        return apiRequest<LogoutResponse>('/api/auth/logout', {
            method: 'POST',
        })
    },

    async userValidation(): Promise<VerifyUserResponse> {
        return apiRequest<VerifyUserResponse>('/api/auth/validate', {
            method: 'GET',
        })
    }

}