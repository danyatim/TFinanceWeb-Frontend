import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import './AuthPage.css';

export default function LoginPage() {
    const [userLogin, setUserLogin] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            await login(userLogin, password);
            navigate('/');
        } catch (err) {
            setError('Неверный логин или пароль');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <h1>Вход</h1>
            <form onSubmit={handleSubmit} className="auth-form">
                <div className="form-group">
                    <label htmlFor="login">Логин</label>
                    <input
                        id="login"
                        type="text"
                        value={userLogin}
                        onChange={(e) => setUserLogin(e.target.value)}
                        placeholder="Введите логин"
                        required
                        disabled={isLoading}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Пароль</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Введите пароль"
                        required
                        disabled={isLoading}
                    />
                </div>
                {error && <div className="error-message">{error}</div>}
                <button
                    type="submit"
                    className="submit-btn"
                    disabled={isLoading}
                >
                    {isLoading ? 'Вход...' : 'Вход'}
                </button>
                <button
                    className="toggle-button"
                    onClick={() => navigate('/register')}
                    disabled={isLoading}
                >
                    Зарегистрироваться
                </button>
            </form>
        </div>
    );
}
