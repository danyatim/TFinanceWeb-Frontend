import { Link } from 'react-router-dom';

export default function NotFoundPage() {
    return (
        <div className="container" style={{ textAlign: 'center' }}>
            <h1>404</h1>
            <p>Page not found</p>
            <Link to="/" className="button button-primary">
                Go to Home
            </Link>
        </div>
    );
}