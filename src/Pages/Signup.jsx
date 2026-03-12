import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, AlertCircle, BookMarked, Mail, Lock, User, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import api from '../api/axios';
import '../styles/Auth.css';

const Signup = ({ setIsAuthenticated }) => {
    const [form, setForm] = useState({ name: '', email: '', password: '', password_confirmation: '' });
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [showPass, setShowPass] = useState(false);
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        setLoading(true); setError(null);
        try {
            const res = await api.post('/register', form);
            if (res.data.token) {
                localStorage.setItem('token', res.data.token);
                localStorage.setItem('userName', res.data.data?.name || 'User');
                setIsAuthenticated(true);
                navigate('/dashboard');
            }
        } catch (err) {
            if (err.response?.data?.errors) {
                const vals = Object.values(err.response.data.errors);
                setError(vals[0][0]);
            } else {
                setError(err.response?.data?.message || 'Registration failed. Check details.');
            }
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
                        Start your <span>journey</span> today.
                    </h2>
                    <p className="auth-panel-subtext">
                        Join our global community of librarians and collectors. Seamlessly archive your legacy.
                    </p>
                    <div className="auth-panel-stats">
                        <div className="auth-stat"><strong>Secure</strong><span>End-to-End</span></div>
                        <div className="auth-stat"><strong>Cloud</strong><span>Sync</span></div>
                    </div>
                </div>
            </div>

            {/* Right Form Panel */}
            <div className="auth-form-panel">
                 <Link to="/" className="auth-back-home">
                    <ArrowLeft size={18} /> Back to Home
                </Link>

                <div className="auth-form-container" data-aos="fade-up">
                    <div className="auth-form-header">
                        <h1>Join us</h1>
                        <p>Create your institutional identity to begin archiving.</p>
                    </div>

                    {error && (
                        <div className="auth-error-msg">
                            <AlertCircle size={20} /> {error}
                        </div>
                    )}

                    <form onSubmit={handleSignup}>
                        <div className="auth-form-field">
                            <label className="auth-form-label">Full Name</label>
                            <div className="auth-field-wrap">
                                <User size={18} className="auth-field-icon" />
                                <input
                                    type="text" className="auth-form-input"
                                    placeholder="Enter your name"
                                    value={form.name}
                                    onChange={e => setForm({ ...form, name: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="auth-form-field">
                            <label className="auth-form-label">Email Address</label>
                            <div className="auth-field-wrap">
                                <Mail size={18} className="auth-field-icon" />
                                <input
                                    type="email" className="auth-form-input"
                                    placeholder="your@email.com"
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
                                    className="auth-form-input" placeholder="Min. 8 characters"
                                    value={form.password}
                                    onChange={e => setForm({ ...form, password: e.target.value })}
                                    required style={{ paddingRight: '56px' }}
                                />
                                <button type="button" onClick={() => setShowPass(!showPass)}
                                    style={{ position: 'absolute', right: '18px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                                    {showPass ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        <div className="auth-form-field">
                            <label className="auth-form-label">Verify Key</label>
                            <div className="auth-field-wrap">
                                <Lock size={18} className="auth-field-icon" />
                                <input
                                    type="password" className="auth-form-input"
                                    placeholder="Confirm password"
                                    value={form.password_confirmation}
                                    onChange={e => setForm({ ...form, password_confirmation: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn-primary-custom auth-submit-btn"
                            disabled={loading}
                        >
                            {loading ? 'Creating...' : <><UserPlus size={20} /> Initialize Account</>}
                        </button>
                    </form>

                    <div className="auth-form-footer">
                        Already have an identity? <Link to="/login">Sign in here</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
