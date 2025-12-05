import { useAuth } from '@/hooks/useAuth';
import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthForm from "@/components/AuthPage/AuthForm"


export function RegisterPage() {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [ formData, setFormData ] = useState({
        login: '',
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

    const togglePasswordVisibility = () => setPasswordVisible(!passwordVisible);
    const toggleConfirmPasswordVisibility = () => setConfirmPasswordVisible(!confirmPasswordVisible);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            await register(formData.login, formData.username, formData.email, formData.password, formData.confirmPassword);
            navigate("/");
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="auth-container">
            <h1>Регистрация</h1>
            <form onSubmit={handleSubmit} className="auth-form">
                <AuthForm
                    Data={formData}
                    setData={setFormData}
                    inputLabel={'Email:'}
                    inputIdString={'email-input'}
                    inputName={'email'}
                    inputType={'email'}
                    Value={formData.email}
                    inputPlaceholder={'Введите Email'}
                    disableFlag={isLoading}>
                </AuthForm>
                <AuthForm
                    Data={formData}
                    setData={setFormData}
                    inputLabel={'Никнейм:'}
                    inputIdString={'username-input'}
                    inputName={'username'}
                    inputType={'username'}
                    Value={formData.username}
                    inputPlaceholder={'Введите никнейм'}
                    disableFlag={isLoading}>
                </AuthForm>
                <AuthForm
                    Data={formData}
                    setData={setFormData}
                    inputLabel={'Логин:'}
                    inputIdString={'login-input'}
                    inputName={'login'}
                    inputType={'login'}
                    Value={formData.login}
                    inputPlaceholder={'Введите Логин'}
                    disableFlag={isLoading}>
                </AuthForm>
                <div style={{position: 'relative'}} className="form-group">
                    <label htmlFor="password-input">Пароль:</label>
                    <input
                        id="password-input"
                        name="password"
                        type={passwordVisible ? 'text' : 'password'}
                        value={formData.password}
                        onChange={(e) => setFormData({...formData, [e.target.name]: e.target.value})}
                        placeholder={'Введите пароль'}
                        disabled={isLoading}
                    />
                    <button
                        className="password-visible-button"
                        type="button"
                        onClick={togglePasswordVisibility}
                        aria-label={passwordVisible ? 'Скрыть пароль' : 'Показать пароль'}
                        disabled={isLoading}
                    >
                        {passwordVisible ? '🙈' : '👁️'}
                    </button>
                </div>
                <div style={{position: 'relative'}} className="form-group">
                    <label htmlFor="confirmPassword-input">Подтвердите пароль:</label>
                    <input
                        id="confirmPassword-input"
                        name="confirmPassword"
                        type={confirmPasswordVisible ? 'text' : 'password'}
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData({...formData, [e.target.name]: e.target.value})}
                        placeholder={'Введите пароль'}
                        disabled={isLoading}
                    />
                    <button
                        className="password-visible-button"
                        type="button"
                        onClick={toggleConfirmPasswordVisibility}
                        aria-label={confirmPasswordVisible ? 'Скрыть пароль' : 'Показать пароль'}
                        disabled={isLoading}
                    >
                        {confirmPasswordVisible ? '🙈' : '👁️'}
                    </button>
                </div>
                <button className="submit-btn" type="submit" disabled={isLoading}>
                    {isLoading ? 'Регистрация...' : 'Зарегистрироваться'}
                </button>
            </form>
            <div className="login">
                <label className="login-label">Уже есть аккаунт?</label>
                <button
                    className="toggle-button"
                    onClick={() => navigate('/login')}
                    disabled={isLoading}
                >
                    Вход
                </button>
            </div>
        </div>
    )
}