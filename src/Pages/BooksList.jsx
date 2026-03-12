import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Edit2, Trash2, Calendar, User as UserIcon, Plus, Search, Book, ShieldCheck, Globe, Hash, Library } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../api/axios';
import '../styles/BooksList.css';
import '../styles/BookCard.css';

const BooksList = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => { fetchBooks(); }, []);

    const fetchBooks = async () => {
        try {
            const res = await api.get('/books');
            setBooks(res.data.data || res.data || []);
        } catch {
            toast.error('Could not load the catalog. Please refresh and try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id, title) => {
        if (!window.confirm(`Remove "${title}" from the registry?`)) return;
        try {
            await api.delete(`/books/${id}`);
            setBooks(b => b.filter(x => x.id !== id));
            toast.success(`"${title}" removed from the catalog.`, {
                style: { borderRadius: '16px', background: '#0f172a', color: '#fff', padding: '18px', borderLeft: '4px solid #10b981' }
            });
        } catch (err) {
            toast.error(err.response?.data?.message || 'Deletion failed. Please try again.');
        }
    };

    const filtered = books.filter(b =>
        b.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.author?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.isbn?.includes(searchTerm)
    );

    if (loading) {
        return (
            <div className="loading-container page-wrapper">
                <div className="animate-spin-slow" style={{ color: 'var(--primary-color)' }}>
                    <BookOpen size={56} />
                </div>
                <p style={{ color: 'var(--text-muted)', fontWeight: 700, marginTop: 12 }}>Fetching catalog records...</p>
            </div>
        );
    }

    return (
        <div className="library-wrapper page-wrapper">
            {/* Banner */}
            <section className="books-banner" data-aos="fade-in">
                <div className="books-banner-content">
                    <div className="books-banner-tag">
                        <Library size={14} /> Official Catalog
                    </div>
                    <h1>The Complete <span>Library</span></h1>
                    <p>Search, manage, and update your complete inventory of literary records in one place.</p>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="library-stats-bar" data-aos="fade-up" data-aos-delay="150">
                <div className="stat-item">
                    <div className="stat-icon-circle"><Book size={26} /></div>
                    <div className="stat-info">
                        <h4>{books.length}</h4>
                        <span>Total Records</span>
                    </div>
                </div>
                <div className="stat-item">
                    <div className="stat-icon-circle" style={{ color: '#6366f1', background: 'rgba(99,102,241,0.08)' }}>
                        <Globe size={26} />
                    </div>
                    <div className="stat-info">
                        <h4>{new Set(books.map(b => b.author)).size}</h4>
                        <span>Unique Authors</span>
                    </div>
                </div>
                <div className="stat-item">
                    <div className="stat-icon-circle" style={{ color: '#10b981', background: 'rgba(16,185,129,0.08)' }}>
                        <ShieldCheck size={26} />
                    </div>
                    <div className="stat-info">
                        <h4>Verified</h4>
                        <span>Data Integrity</span>
                    </div>
                </div>
            </section>

            {/* Toolbar */}
            <section className="filter-section">
                <div className="filter-left" data-aos="fade-right">
                    <h2>Library Catalog</h2>
                    <p>Browse and manage all publications.</p>
                </div>
                <div className="filter-right" data-aos="fade-left">
                    <div className="search-input-wrap">
                        <Search className="search-icon-pos" size={20} />
                        <input
                            type="text"
                            placeholder="Search by title, author or ISBN..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <Link to="/add-book" className="btn-primary-custom" style={{ whiteSpace: 'nowrap' }}>
                        <Plus size={20} /> Add Book
                    </Link>
                </div>
            </section>

            {/* Grid */}
            <div className="library-container">
                {filtered.length === 0 ? (
                    <div className="library-empty-state" data-aos="zoom-in">
                        <div className="empty-state-icon-box"><Search size={44} /></div>
                        <h3 className="library-empty-title">No results found</h3>
                        <p className="library-empty-desc">
                            No publications matched your search query. Try adjusting your keywords.
                        </p>
                        <button onClick={() => setSearchTerm('')} className="btn-secondary-custom">
                            Clear Search
                        </button>
                    </div>
                ) : (
                    <div className="library-grid">
                        {filtered.map((book, idx) => (
                            <div key={book.id} className="book-card" data-aos="fade-up" data-aos-delay={(idx % 4) * 80}>
                                <div className="book-card-price-badge">${book.price}</div>
                                <div className="book-card-cover">
                                    <BookOpen className="card-cover-icon" size={72} />
                                </div>
                                <div className="book-card-body">
                                    <div className="book-card-main-info">
                                        <h3 className="book-card-title">{book.title}</h3>
                                        <p className="book-card-author"><UserIcon size={15} /> {book.author}</p>
                                    </div>
                                    <div className="book-card-stats-grid">
                                        <div className="card-stat-pill">
                                            <Hash size={14} /><span>ISBN: {book.isbn}</span>
                                        </div>
                                        <div className="card-stat-pill">
                                            <Calendar size={14} /><span>{book.publishedDate}</span>
                                        </div>
                                    </div>
                                    <div className="book-card-meta">
                                        <div className="card-uploader-info">
                                            Catalogued by: <strong>{book.user?.name || 'Administrator'}</strong>
                                        </div>
                                    </div>
                                    <div className="book-card-actions">
                                        <Link to={`/edit-book/${book.id}`} className="btn-card-edit">
                                            <Edit2 size={16} /> Edit
                                        </Link>
                                        <button onClick={() => handleDelete(book.id, book.title)} className="btn-card-delete">
                                            <Trash2 size={16} /> Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default BooksList;
