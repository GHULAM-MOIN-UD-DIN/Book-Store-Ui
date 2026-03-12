import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Star, Zap, Shield, Heart, ArrowRight, ShoppingCart, TrendingUp, Trophy, Users, Globe, BookText, Newspaper, ChevronRight, CheckCircle, Award, Layers, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../api/axios';
import '../styles/Home.css';
import '../styles/BookCard.css';

/**
 * Home Component
 * Museum-Grade Professional Interface
 * Upgraded to 'End-Level' with advanced interactions and content depth.
 */
const Home = ({ isAuthenticated }) => {
    const [featuredCollection, setFeaturedCollection] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadInitialContent = async () => {
            try {
                const response = await api.get('/books');
                const bookData = response.data.data || response.data || [];
                setFeaturedCollection(Array.isArray(bookData) ? bookData.slice(0, 3) : []);
            } catch (err) {
                console.error("Content retrieval failure:", err);
                setFeaturedCollection([]);
            } finally {
                setIsLoading(false);
            }
        };
        loadInitialContent();
    }, []);

    const processAddToCart = (title) => {
        toast.success(`${title} recognized and archived.`, {
            style: {
                borderRadius: '20px',
                background: '#0f172a',
                color: '#ffffff',
                padding: '24px',
                border: '1px solid rgba(255,255,255,0.1)',
                fontSize: '1rem',
                fontWeight: '700'
            },
            icon: <ShoppingCart size={24} className="text-orange-400" />
        });
    };

    return (
        <div className="landing-root">
            {/* 🌌 CINEMATIC GLOBAL BACKGROUND */}
            <div className="global-gps-container">
                <div className="gps-glow-orb orb-1"></div>
                <div className="gps-glow-orb orb-2"></div>
                <div className="gps-glow-orb orb-3"></div>
            </div>

            {/* 🏗️ 1. ARCHITECTURAL BANNER */}
            <section className="primary-introduction">
                <div className="banner-layout-container">
                    <div className="text-content-column" data-aos="fade-right">
                        <div className="brand-announcement-badge">
                            <Award size={14} fill="currentColor" /> Industry Standard Achievement
                        </div>
                        <h1 className="main-headline">
                            Curating the <br />
                            <span>Digital Archive</span>
                        </h1>
                        <p className="sub-headline-text">
                            Experience a high-fidelity system for literary organization.
                            Engineered for those who value structural integrity and narrative excellence.
                        </p>
                        <div className="action-button-group">
                            <Link to="/books" className="btn-primary-custom" style={{ borderRadius: '100px' }}>
                                Enter Repository <ArrowRight size={20} />
                            </Link>
                            {!isAuthenticated && (
                                <Link to="/signup" className="btn-secondary-custom" style={{ borderRadius: '100px', background: 'transparent', border: '2px solid var(--secondary-color)', color: 'var(--secondary-color)' }}>
                                    Create Identity
                                </Link>
                            )}
                        </div>

                        {/* TRUST SEALS */}
                        <div className="trust-logos-row" style={{ marginTop: '60px', opacity: 0.6, display: 'flex', gap: '40px', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 800, fontSize: '0.9rem' }}>
                                <ShieldCheck size={20} /> SECURE DATABASE
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 800, fontSize: '0.9rem' }}>
                                <Layers size={20} /> VERIFIED RECORDS
                            </div>
                        </div>
                    </div>

                    <div className="imagery-visual-column" data-aos="zoom-in-left" aria-hidden="true">
                        <div className="metric-overlay-card top-aligned animate-float pulse-radar">
                            <div className="icon-surface pulse-radar"><Trophy fill="white" size={24} /></div>
                            <div>
                                <strong className="metric-label">Elite Selections</strong>
                                <small className="metric-subtext">Quality Assured</small>
                            </div>
                        </div>

                        <div className="frame-image-wrapper">
                            <img
                                src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=90"
                                alt="Prime Repository"
                                className="banner-display-image"
                            />
                        </div>

                        <div className="metric-overlay-card bottom-aligned animate-float" style={{ animationDelay: '1.5s' }}>
                            <div className="icon-surface accent-themed pulse-radar"><TrendingUp size={24} /></div>
                            <div>
                                <strong className="metric-label">Market Velocity</strong>
                                <small className="metric-subtext">Real-time Analytics</small>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 📊 2. ANALYTIC DATAPOINTS */}
            <section className="platform-data-metrics" data-aos="fade-up">
                <div className="metrics-grid-container">
                    <div className="metric-data-point">
                        <Users size={35} strokeWidth={2.5} />
                        <div className="metric-info">
                            <h3>12.8K</h3>
                            <p>Global Professionals</p>
                        </div>
                    </div>
                    <div className="metric-data-point">
                        <BookOpen size={35} strokeWidth={2.5} />
                        <div className="metric-info">
                            <h3>6.4K+</h3>
                            <p>Premium Documents</p>
                        </div>
                    </div>
                    <div className="metric-data-point">
                        <Globe size={35} strokeWidth={2.5} />
                        <div className="metric-info">
                            <h3>82</h3>
                            <p>Active Regions</p>
                        </div>
                    </div>
                    <div className="metric-data-point">
                        <Star size={35} strokeWidth={2.5} />
                        <div className="metric-info">
                            <h3>4.98</h3>
                            <p>Integrity Score</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 🏛️ 3. MISSION & CORE ARCHITECTURE */}
            <section className="about-overview-section">
                <div className="about-container">
                    <div className="about-visual" data-aos="fade-right">
                        <div className="about-image-stack">
                            <img src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Institutional Quality" className="img-main" />
                            <div className="experience-badge shadow-premium pulse-radar">
                                <h3>15+</h3>
                                <span>Global Awards</span>
                            </div>
                        </div>
                    </div>
                    <div className="about-content" data-aos="fade-left">
                        <div className="context-tag">CORE MISSION</div>
                        <h2 className="display-heading">Defining the <span>Next Standard</span></h2>
                        <p className="description-text">
                            We operate at the intersection of classical literature and advanced cloud infrastructure.
                            Our mission is to provide an immutable platform for the preservation and dissemination
                            of human knowledge with zero compromises on security or accessibility.
                        </p>
                        <div className="about-features-list">
                            <div className="feature-item-inline">
                                <CheckCircle size={22} className="text-orange-500" />
                                <span>Advanced Metadata Protocols</span>
                            </div>
                            <div className="feature-item-inline">
                                <CheckCircle size={22} className="text-indigo-500" />
                                <span>Multi-Layer Distribution Sync</span>
                            </div>
                        </div>
                        <button className="btn-primary-custom" style={{ marginTop: '40px', borderRadius: '100px' }}>
                            Review Organization Charter
                        </button>
                    </div>
                </div>
            </section>

            {/* 📚 4. REPOSITORY CATALOGUE */}
            <section className="curated-catalog-view">
                <div className="container-fixed">
                    <div className="directional-header" data-aos="fade-up">
                        <div className="context-tag">VERIFIED ARCHIVE</div>
                        <h2 className="display-heading">Latest <span>Releases</span></h2>
                        <p className="description-text">Monitor the most significant additions to our secure literature database.</p>
                    </div>

                    <div className="catalog-display-grid">
                        {isLoading ? (
                            <div className="synchronizing-state">Querying database...</div>
                        ) : featuredCollection.length > 0 ? (
                            featuredCollection.map((item, idx) => (
                                <div key={item.id} className="book-card" data-aos="fade-up" data-aos-delay={idx * 200}>
                                    <div className="book-card-price-badge">${item.price}</div>
                                    <div className="book-card-cover">
                                        <div className="card-cover-pattern"></div>
                                        <BookOpen className="card-cover-icon" size={80} />
                                    </div>
                                    <div className="book-card-body">
                                        <h3 className="book-card-title">{item.title}</h3>
                                        <p className="book-card-author">Protocol: {item.author}</p>

                                        <div className="catalog-action-row">
                                            <button
                                                onClick={() => processAddToCart(item.title)}
                                                className="btn-add-to-cart"
                                            >
                                                <ShoppingCart size={18} /> Archive
                                            </button>
                                            <Link to="/books" className="btn-view-details">
                                                Inquire
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="empty-catalog-fallback">Awaiting synchronization.</div>
                        )}
                    </div>

                    <div className="centralized-navigation" data-aos="fade-up">
                        <Link to="/books" className="text-cta-link">
                            Inspect Full Repository <ArrowRight size={24} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* 📝 5. STRATEGIC INSIGHTS (BLOG) */}
            <section className="latest-insights-section">
                <div className="container-fixed">
                    <div className="directional-header" data-aos="fade-up">
                        <div className="context-tag">INTELLIGENCE UNIT</div>
                        <h2 className="display-heading">Sector <span>Analysis</span></h2>
                        <p className="description-text">Strategic reports on digital archiving trends and publication security.</p>
                    </div>

                    <div className="insights-grid">
                        <div className="insight-card" data-aos="fade-right">
                            <div className="insight-image">
                                <img src="https://images.unsplash.com/photo-1507146426996-ef05306b995a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Analysis 1" />
                                <div className="insight-date">Q1 2026</div>
                            </div>
                            <div className="insight-content">
                                <span className="insight-category"><BookText size={16} /> Technical Whitepaper</span>
                                <h3>Immutable Records: The Future of Database Integrity</h3>
                                <p>An in-depth study on how decentralized verification is changing the landscape of online libraries.</p>
                                <Link to="/" className="insight-link">Download Report <ChevronRight size={18} /></Link>
                            </div>
                        </div>
                        <div className="insight-card" data-aos="fade-left">
                            <div className="insight-image">
                                <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Analysis 2" />
                                <div className="insight-date">Q1 2026</div>
                            </div>
                            <div className="insight-content">
                                <span className="insight-category"><Newspaper size={16} /> Market Bulletin</span>
                                <h3>Analyzing Global Shift in Digital Consumption</h3>
                                <p>Why institutional libraries are migrating to private cloud infrastructure at record speeds.</p>
                                <Link to="/" className="insight-link">Review Bulletin <ChevronRight size={18} /></Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 🛠️ 6. OPERATIONAL FRAMEWORK */}
            <section className="operational-workflow">
                <div className="container-fixed">
                    <div className="directional-header" data-aos="fade-up">
                        <div className="context-tag">DEPLOYMENT CYCLE</div>
                        <h2 className="display-heading" style={{ color: 'white' }}>System <span>Onboarding</span></h2>
                    </div>

                    <div className="workflow-display-grid">
                        <div className="workflow-card" data-aos="fade-up" data-aos-delay="0">
                            <div className="sequence-id">01</div>
                            <h3>Protocol Initiation</h3>
                            <p>Register your professional credentials within our secure stakeholder database.</p>
                        </div>
                        <div className="workflow-card" data-aos="fade-up" data-aos-delay="100">
                            <div className="sequence-id">02</div>
                            <h3>Resource Selection</h3>
                            <p>Query our refined indices to locate precise publications and historic records.</p>
                        </div>
                        <div className="workflow-card" data-aos="fade-up" data-aos-delay="200">
                            <div className="sequence-id">03</div>
                            <h3>Library Integration</h3>
                            <p>Manage and synchronize collections across your verified professional accounts.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 💬 7. STAKEHOLDER FEEDBACK */}
            <section className="community-feedback">
                <div className="feedback-content-wrap">
                    <div className="testimonial-surface" data-aos="zoom-in">
                        <div className="quotation-mark">“</div>
                        <p>The operational fidelity of BookStand has established a new benchmark for institutional literature management. Truly a state-of-the-art solution.</p>
                        <div className="feedback-user-identity">
                            <div className="identity-avatar" style={{ background: 'var(--primary-color)' }}>RC</div>
                            <div className="identity-details">
                                <strong className="full-name">Robert Chen</strong>
                                <span className="position-title">Director of Records, Global Academy</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 📢 8. FINAL INTEGRATION */}
            <section className="final-engagement-banner" data-aos="fade-up">
                <div className="engagement-content-inner">
                    <h2>Initiate Your <span>Digital Chapter</span></h2>
                    <p>Contact our distribution team or initialize your account to join the elite literature network.</p>
                    <Link to={isAuthenticated ? "/add-book" : "/signup"} className="btn-primary-custom engagement-btn" style={{ borderRadius: '100px', fontSize: '1.2rem', padding: '20px 50px' }}>
                        {isAuthenticated ? 'Add New Publication' : 'Initialize Infrastructure'}
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
