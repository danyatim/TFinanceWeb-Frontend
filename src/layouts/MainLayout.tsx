import { Outlet, Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import './MainLayout.css';

export default function MainLayout() {
    const { user, isAuthenticated, logout } = useAuth();

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    return (
        <div className="main-layout">
            <header className="header">
                <nav className="nav">
                    <Link to="/" className="logo">
                        T-Finance-Web
                    </Link>
                    <div className="nav-links">
                        <Link to="/">Home</Link>
                        {isAuthenticated ? (
                            <>
                                <span>Welcome, {user?.username}!</span>
                                <button onClick={handleLogout} className="logout-button">
                                    Logout
                                </button>
                            </>
                        ) : (
                            <Link to="/login">Login</Link>
                        )}
                    </div>
                </nav>
            </header>
            <main className="main">
                <Outlet />
            </main>
            <footer className="footer">
                <p>&copy; 2025 T-Finance-Web. All rights reserved.</p>
            </footer>
        </div>
    );
}
