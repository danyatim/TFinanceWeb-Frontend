/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_API_URL: string;
    readonly VITE_APP_NAME: string;
    // Добавьте другие переменные здесь
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}