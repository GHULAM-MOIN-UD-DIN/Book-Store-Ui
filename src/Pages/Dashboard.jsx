import { useState, useEffect } from 'react';
import { User, Mail, BookOpen, Activity, ArrowRight, Plus, List, Sparkles, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import '../styles/Dashboard.css';

const Dashboard = () => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const res = await api.get('/profile');
                setProfile(res.data.data);
            } catch (err) {
                console.error('Profile load error:', err);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    if (loading) {
        return (
            <div className="loading-fullscreen page-wrapper">
                <div className="animate-spin-slow" style={{ color: 'var(--primary-color)' }}>
                    <Activity size={48} />
                </div>
                <p>Loading your workspace...</p>
            </div>
        );
    }

    const books = profile?.books || [];
    const firstName = profile?.name?.split(' ')[0] || 'there';
    const initial = profile?.name?.charAt(0)?.toUpperCase() || 'U';

    return (
        <div className="dashboard-root page-wrapper">
            {/* Header Banner */}
            <div className="dashboard-header-banner" data-aos="fade-down">
                <div className="dashboard-header-orb dashboard-orb-1"></div>
                <div className="dashboard-header-orb dashboard-orb-2"></div>
                <div className="dashboard-header-content">
                    <div className="dashboard-welcome-tag">
                        <Sparkles size={14} /> Your Workspace
                    </div>
                    <h1>Hello, <span>{firstName}</span> 👋</h1>
                    <p>Welcome back to your BookStand workspace. Here's a summary of your collection and activity.</p>
                </div>
            </div>

            <div className="dashboard-grid">
                {/* Profile Card */}
                <div data-aos="fade-right">
                    <div className="profile-card">
                        <div className="profile-avatar-ring animate-pulse-glow">
                            {initial}
                            <div className="profile-online-dot"></div>
                        </div>
                        <h2 className="profile-name">{profile?.name || 'Your Name'}</h2>
                        <div className="profile-email-tag">
                            <Mail size={14} /> {profile?.email || 'email@example.com'}
                        </div>
                        <div className="profile-stats-strip">
                            <div className="profile-stat">
                                <h4>{books.length}</h4>
                                <span>Published</span>
                            </div>
                            <div className="profile-stat-div"></div>
                            <div className="profile-stat">
                                <h4 style={{ color: 'var(--success)' }}>Active</h4>
                                <span>Status</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="dashboard-main-col" data-aos="fade-left">
                    {/* Stats Row */}
                    <div className="stat-cards-row">
                        <div className="stat-card stat-card-primary">
                            <div className="stat-card-bg-icon"><BookOpen size={40} /></div>
                            <div className="stat-card-icon"><BookOpen size={24} /></div>
                            <h2>{books.length}</h2>
                            <p>Total Publications</p>
                        </div>
                        <div className="stat-card stat-card-accent">
                            <div className="stat-card-bg-icon"><TrendingUp size={40} /></div>
                            <div className="stat-card-icon"><TrendingUp size={24} /></div>
                            <h2>Active</h2>
                            <p>Account Status</p>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="quick-actions-panel">
                        <p className="panel-title">Quick Actions</p>
                        <div className="action-buttons-grid">
                            <Link to="/add-book" className="action-btn-row action-btn-add">
                                <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <Plus size={20} /> Add New Publication
                                </span>
                                <ArrowRight size={18} />
                            </Link>
                            <Link to="/books" className="action-btn-row action-btn-manage">
                                <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <List size={20} /> Browse Full Catalog
                                </span>
                                <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>

                    {/* Recent Books */}
                    <div className="recent-books-panel">
                        <div className="recent-header">
                            <p className="panel-title" style={{ marginBottom: 0 }}>Recent Publications</p>
                            <Link to="/books">View All</Link>
                        </div>

                        {books.length === 0 ? (
                            <div className="dashboard-empty">
                                <BookOpen size={64} />
                                <h3>Your library is empty</h3>
                                <p>Start building your collection by adding your first publication.</p>
                                <Link to="/add-book" className="btn-primary-custom">
                                    <Plus size={18} /> Add First Book
                                </Link>
                            </div>
                        ) : (
                            <div>
                                {books.slice(0, 5).map((book) => (
                                    <div key={book.id} className="book-list-item">
                                        <div className="book-list-left">
                                            <div className="book-list-initial">
                                                {book.title.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <div className="book-list-title">{book.title}</div>
                                                <div className="book-list-author">By {book.author}</div>
                                            </div>
                                        </div>
                                        <div className="book-list-right">
                                            <div className="book-list-price">${book.price}</div>
                                            <div className="book-list-date">{book.publishedDate}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
