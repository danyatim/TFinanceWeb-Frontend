import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import MainLayout from './layouts/MainLayout';
import {HomePage} from './pages/HomePage';
import AuthPage from './pages/LoginPage.tsx';
import NotFoundPage from './pages/NotFoundPage';
import './App.css';
import {RegisterPage} from "@/pages/RegisterPage.tsx";

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<MainLayout />}>
                        <Route index element={<HomePage />} />
                        <Route path="login" element={<AuthPage />} />
                        <Route path="register" element={<RegisterPage/>} />
                        <Route path="*" element={<NotFoundPage />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
