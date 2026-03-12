import { Link } from 'react-router-dom';
import { BookMarked, Twitter, Instagram, Linkedin, Github, Mail, Phone, MapPin, Send } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="footer-wrapper">
            {/* GPS Background Orbs */}
            <div className="footer-gps-layer">
                <div className="footer-orb footer-orb-1"></div>
                <div className="footer-orb footer-orb-2"></div>
            </div>

            {/* Neon Border Line */}
            <div className="footer-top-line"></div>

            <div className="footer-body">
                <div className="footer-main-grid">

                    {/* Brand Column */}
                    <div className="footer-brand-col" data-aos="fade-up">
                        <Link to="/" className="footer-logo-link">
                            <div className="footer-logo-icon">
                                <BookMarked size={26} strokeWidth={2.5} />
                            </div>
                            BookStand
                        </Link>
                        <p className="footer-brand-desc">
                            The premier digital platform for book inventory management. 
                            Professional tools engineered for librarians, collectors, and avid readers worldwide.
                        </p>
                        <div className="footer-socials">
                            <a href="#" className="footer-social-btn" aria-label="Twitter"><Twitter size={20} /></a>
                            <a href="#" className="footer-social-btn" aria-label="Instagram"><Instagram size={20} /></a>
                            <a href="#" className="footer-social-btn" aria-label="LinkedIn"><Linkedin size={20} /></a>
                            <a href="#" className="footer-social-btn" aria-label="GitHub"><Github size={20} /></a>
                        </div>
                    </div>

                    {/* Platform Links */}
                    <div className="footer-nav-col" data-aos="fade-up" data-aos-delay="100">
                        <h4>Platform</h4>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/books">Browse Catalog</Link></li>
                            <li><Link to="/dashboard">Dashboard</Link></li>
                            <li><Link to="/add-book">Add Publication</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="footer-nav-col" data-aos="fade-up" data-aos-delay="200">
                        <h4>Contact Us</h4>
                        <div className="footer-contact-item">
                            <Mail size={18} />
                            <span>support@bookstand.io</span>
                        </div>
                        <div className="footer-contact-item">
                            <Phone size={18} />
                            <span>+1 (234) 567-8910</span>
                        </div>
                        <div className="footer-contact-item">
                            <MapPin size={18} />
                            <span>123 Archive Way, New York, NY 10001</span>
                        </div>
                    </div>

                    {/* Newsletter */}
                    <div className="footer-newsletter-col" data-aos="fade-up" data-aos-delay="300">
                        <h4>Stay Updated</h4>
                        <p>Subscribe for catalog updates, feature releases, and publishing industry news.</p>
                        <div className="newsletter-form">
                            <input type="email" placeholder="your@email.com" aria-label="Newsletter email" />
                            <button className="newsletter-submit" aria-label="Subscribe">
                                <Send size={16} /> Subscribe
                            </button>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="footer-copyright">
                        &copy; {year} BookStand Inc. All rights reserved.
                    </p>
                    <div className="footer-legal">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Use</a>
                        <a href="#">Cookie Settings</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
