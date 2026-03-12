import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BookMarked, LogIn, UserPlus, LogOut, Menu, X, User, ChevronRight } from 'lucide-react';
import '../styles/Navbar.css';

const Navbar = ({ isAuthenticated, setIsAuthenticated }) => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();
    const userName = localStorage.getItem('userName') || 'User';
    const initial = userName.charAt(0).toUpperCase();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 30);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userName');
        setIsAuthenticated(false);
        setMenuOpen(false);
        navigate('/');
    };

    return (
        <nav className={`navbar-wrapper ${scrolled ? 'scrolled' : ''}`} role="navigation">
            <div className="navbar-inner">
                {/* Brand */}
                <Link to="/" className="navbar-brand-container" onClick={() => setMenuOpen(false)}>
                    <div className="brand-icon-wrap">
                        <BookMarked size={22} strokeWidth={2.5} />
                    </div>
                    <span className="brand-text">BookStand</span>
                </Link>

                {/* Center Links */}
                <div className="navbar-center-links">
                    <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active-nav' : ''}`}>
                        Home
                    </NavLink>
                    <NavLink to="/books" className={({ isActive }) => `nav-link ${isActive ? 'active-nav' : ''}`}>
                        Catalog
                    </NavLink>
                    {isAuthenticated && (
                        <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active-nav' : ''}`}>
                            Dashboard
                        </NavLink>
                    )}
                </div>

                {/* Right Actions */}
                <div className="navbar-right-actions">
                    {isAuthenticated ? (
                        <div className="user-profile-nav">
                            <span className="user-greeting">
                                <User size={16} strokeWidth={2.5} />
                                {userName.split(' ')[0]}
                            </span>
                            <button onClick={handleLogout} className="btn-logout">
                                <LogOut size={16} /> Sign Out
                            </button>
                        </div>
                    ) : (
                        <>
                            <Link to="/login" className="btn-login-nav">
                                <LogIn size={16} /> Sign In
                            </Link>
                            <Link to="/signup" className="btn-signup-nav">
                                <UserPlus size={16} /> Join Free
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile Toggle */}
                <button className="mobile-menu-btn" onClick={() => setMenuOpen(true)} aria-label="Open menu">
                    <Menu size={26} />
                </button>
            </div>

            {/* Mobile Full-Screen Overlay */}
            <div className={`navbar-menu-overlay ${menuOpen ? 'show' : ''}`}>
                <div className="mobile-overlay-header">
                    <Link to="/" className="navbar-brand-container" onClick={() => setMenuOpen(false)}>
                        <div className="brand-icon-wrap">
                            <BookMarked size={22} strokeWidth={2.5} />
                        </div>
                        <span className="brand-text" style={{ color: 'white' }}>BookStand</span>
                    </Link>
                    <button className="mobile-close-btn" onClick={() => setMenuOpen(false)}>
                        <X size={28} />
                    </button>
                </div>

                <div className="mobile-menu-content">
                    <Link to="/" onClick={() => setMenuOpen(false)} className="mobile-nav-link">Home</Link>
                    <Link to="/books" onClick={() => setMenuOpen(false)} className="mobile-nav-link">Catalog</Link>
                    {isAuthenticated && (
                        <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="mobile-nav-link">Dashboard</Link>
                    )}
                </div>

                <div className="mobile-auth-section">
                    {isAuthenticated ? (
                        <button onClick={handleLogout} className="mobile-action-btn logout">
                            <LogOut size={20} /> Sign Out of Account
                        </button>
                    ) : (
                        <>
                            <Link to="/login" onClick={() => setMenuOpen(false)} className="mobile-action-btn">
                                <LogIn size={20} /> Sign In
                            </Link>
                            <Link to="/signup" onClick={() => setMenuOpen(false)} className="mobile-btn-primary">
                                <ChevronRight size={20} /> Create Account — Free
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
