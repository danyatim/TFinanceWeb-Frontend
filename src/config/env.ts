interface EnvConfig {
    apiUrl: string;
    appName: string;
}

export const env: EnvConfig = {
    apiUrl: import.meta.env.VITE_API_URL,
    appName: import.meta.env.VITE_APP_NAME,
};