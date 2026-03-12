import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, LogIn, AlertCircle, BookMarked, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import api from '../api/axios';
import '../styles/Auth.css';

const Login = ({ setIsAuthenticated }) => {
    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [showPass, setShowPass] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true); setError(null);
        try {
            const res = await api.post('/login', form);
            if (res.data.token) {
                localStorage.setItem('token', res.data.token);
                localStorage.setItem('userName', res.data.data?.name || 'User');
                setIsAuthenticated(true);
                navigate('/dashboard');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid credentials. Please verify your details.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            {/* Left Visual Panel */}
            <div className="auth-visual-panel">
                <div className="auth-panel-bg"></div>
                <div className="auth-panel-overlay"></div>
                <div className="auth-panel-orb orb-a"></div>
                <div className="auth-panel-orb orb-b"></div>

                <div className="auth-panel-content">
                    <Link to="/" className="auth-panel-logo">
                        <div className="auth-panel-logo-icon"><BookMarked size={26} strokeWidth={2.5} /></div>
                        BookStand
                    </Link>
                    <h2 className="auth-panel-quote">
                        Your archive, <span>elevated</span>.
                    </h2>
                    <p className="auth-panel-subtext">
                        The definitive solution for modern inventory control and literary management. 
                    </p>
                    <div className="auth-panel-stats">
                        <div className="auth-stat"><strong>25k+</strong><span>Inventory</span></div>
                        <div className="auth-stat"><strong>99%</strong><span>Uptime</span></div>
                    </div>
                </div>
            </div>

            {/* Right Form Panel */}
            <div className="auth-form-panel">
                {/* Back to Home Action */}
                <Link to="/" className="auth-back-home">
                    <ArrowLeft size={18} /> Back to Home
                </Link>

                <div className="auth-form-container" data-aos="fade-up">
                    <div className="auth-form-header">
                        <h1>Log in</h1>
                        <p>Welcome back! Please enter your credentials.</p>
                    </div>

                    {error && (
                        <div className="auth-error-msg">
                            <AlertCircle size={20} /> {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin}>
                        <div className="auth-form-field">
                            <label className="auth-form-label">Work Email</label>
                            <div className="auth-field-wrap">
                                <Mail size={18} className="auth-field-icon" />
                                <input
                                    type="email" className="auth-form-input"
                                    placeholder="name@company.com"
                                    value={form.email}
                                    onChange={e => setForm({ ...form, email: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="auth-form-field">
                            <label className="auth-form-label">Security Key</label>
                            <div className="auth-field-wrap">
                                <Lock size={18} className="auth-field-icon" />
                                <input
                                    type={showPass ? 'text' : 'password'}
                                    className="auth-form-input" placeholder="Enter your password"
                                    value={form.password}
                                    onChange={e => setForm({ ...form, password: e.target.value })}
                                    required
                                    style={{ paddingRight: '56px' }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPass(!showPass)}
                                    style={{ position: 'absolute', right: '18px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                                    aria-label="Toggle password"
                                >
                                    {showPass ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn-primary-custom auth-submit-btn"
                            disabled={loading}
                        >
                            {loading ? 'Authenticating...' : <><LogIn size={20} /> Access Workspace</>}
                        </button>
                    </form>

                    <div className="auth-form-footer">
                        Don't have an account? <Link to="/signup">Register Now</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
