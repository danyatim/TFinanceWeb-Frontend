import type { User} from '@/types/authTypes.ts'
import {createContext, type ReactNode, useEffect, useState} from "react";
import {authApi} from "@/api/auth.ts";

interface AuthContextTape {
    user: User | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    login: (
        username: string,
        password: string
    ) => Promise<void>;
    register: (
        login: string,
        username: string,
        email: string,
        password: string,
        confirmPassword: string,
    ) => Promise<void>;
    logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextTape|undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    const checkAuth = async () => {
        try {
            const currentUser = await authApi.userValidation()
            if (currentUser.user) {
                setUser(currentUser.user);
                setIsAuthenticated(true);
            }
        } catch (error) {
            setUser(null);
            setIsAuthenticated(false)
        } finally {
            setIsLoading(false);
        }
    };

    const register = async (
        login: string,
        username: string,
        email: string,
        password: string,
        confirmPassword: string,
    ) => {
        await authApi.register({
            login,
            username,
            email,
            password,
            confirmPassword,
        });
    };

    const login = async (login: string, password: string) => {
        const response = await authApi.login({ login, password });
        if (response.user) {
            setUser(response.user);
            setIsAuthenticated(true);
        }
    };

    const logout = async () => {
        await authApi.logout();
        setUser(null);
        setIsAuthenticated(false);
    };
    const value = {
        user,
        isLoading,
        isAuthenticated,
        login,
        register,
        logout,
    };

    useEffect(() => {
        checkAuth()
    }, []);

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}