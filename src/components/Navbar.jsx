import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const { pathname } = useLocation();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const isActive = (path) => pathname === path ? 'nav-link active' : 'nav-link';

    return (
        <nav className="navbar">
            <div className="container">
                <Link to="/" className="navbar-logo">
                    <div className="logo-icon">📰</div>
                    News<span>Pulse</span>
                </Link>

                <div className="navbar-links">
                    <Link to="/" className={isActive('/')}>Home</Link>
                    {user && <Link to="/personalized" className={isActive('/personalized')}>For You</Link>}

                    {user ? (
                        <>
                            <Link to="/preferences" className={isActive('/preferences')}>Preferences</Link>
                            <div className="user-badge">
                                <div className="user-avatar">{user.name?.[0]?.toUpperCase()}</div>
                                <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{user.name}</span>
                            </div>
                            <button className="nav-btn outline" onClick={handleLogout}>Sign Out</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login"><button className="nav-btn outline">Sign In</button></Link>
                            <Link to="/register"><button className="nav-btn">Get Started</button></Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
