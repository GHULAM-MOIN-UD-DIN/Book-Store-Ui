import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { BookMarked, Save, User, DollarSign, Hash, Calendar, Book, ArrowLeft, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../api/axios';
import '../styles/BookForm.css';

const EditBook = () => {
    const { id } = useParams();
    const [form, setForm] = useState({ title: '', author: '', isbn: '', price: '', publishedDate: '' });
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const load = async () => {
            try {
                const res = await api.get(`/books/${id}`);
                const b = res.data.data || res.data;
                setForm({ title: b.title || '', author: b.author || '', isbn: b.isbn || '', price: b.price || '', publishedDate: b.publishedDate || '' });
            } catch {
                toast.error('Could not load book data.');
                navigate('/books');
            } finally {
                setFetching(false);
            }
        };
        load();
    }, [id, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.put(`/books/${id}`, form);
            toast.success('Record updated successfully in the catalog.', {
                style: { borderRadius: '16px', background: '#0f172a', color: '#fff', padding: '18px', borderLeft: '4px solid #10b981' }
            });
            navigate('/books');
        } catch (err) {
            const errors = err.response?.data?.errors;
            const msg = errors ? Object.values(errors)[0][0] : (err.response?.data?.message || 'Update failed. Please check the form.');
            toast.error(msg, { style: { borderRadius: '14px', borderLeft: '4px solid #ef4444' } });
        } finally {
            setLoading(false);
        }
    };

    const update = (field, val) => setForm(f => ({ ...f, [field]: val }));

    if (fetching) {
        return (
            <div className="loading-fullscreen page-wrapper">
                <div className="animate-spin-slow" style={{ color: 'var(--primary-color)' }}>
                    <RefreshCw size={48} />
                </div>
                <p style={{ color: 'var(--text-muted)', fontWeight: 700, marginTop: 12 }}>Loading publication data...</p>
            </div>
        );
    }

    return (
        <div className="book-form-page page-wrapper">
            {/* Banner */}
            <div className="book-form-banner" data-aos="fade-down">
                <div className="book-form-banner-content">
                    <div className="book-form-banner-tag"><BookMarked size={14} /> Edit Record</div>
                    <h1>Update Publication</h1>
                    <p>Modify the details of an existing record in the BookStand catalog.</p>
                </div>
            </div>

            {/* Form Card */}
            <div className="book-form-card" data-aos="fade-up">
                <div className="book-form-section-title">
                    <div className="book-form-icon-wrap"><Save size={28} /></div>
                    <div>
                        <h2>Edit Details</h2>
                        <p>Update the required fields and save the changes.</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="book-form">
                    <div className="book-form-grid">
                        {/* Title */}
                        <div className="book-form-group full-width">
                            <label className="book-form-label">Book Title</label>
                            <div className="input-with-icon">
                                <Book size={18} className="input-icon-left" />
                                <input type="text" className="book-form-input" placeholder="e.g. The Great Gatsby"
                                    value={form.title} onChange={e => update('title', e.target.value)} required />
                            </div>
                        </div>

                        {/* Author */}
                        <div className="book-form-group">
                            <label className="book-form-label">Author Name</label>
                            <div className="input-with-icon">
                                <User size={18} className="input-icon-left" />
                                <input type="text" className="book-form-input" placeholder="Author's full name"
                                    value={form.author} onChange={e => update('author', e.target.value)} required />
                            </div>
                        </div>

                        {/* ISBN */}
                        <div className="book-form-group">
                            <label className="book-form-label">ISBN</label>
                            <div className="input-with-icon">
                                <Hash size={18} className="input-icon-left" />
                                <input type="text" className="book-form-input" placeholder="e.g. 978-3-16-148410-0"
                                    value={form.isbn} onChange={e => update('isbn', e.target.value)} required />
                            </div>
                        </div>

                        {/* Price */}
                        <div className="book-form-group">
                            <label className="book-form-label">Retail Price (USD)</label>
                            <div className="input-with-icon">
                                <DollarSign size={18} className="input-icon-left" />
                                <input type="number" className="book-form-input" placeholder="e.g. 29.99"
                                    value={form.price} onChange={e => update('price', e.target.value)}
                                    step="0.01" min="0" required />
                            </div>
                        </div>

                        {/* Date */}
                        <div className="book-form-group">
                            <label className="book-form-label">Publication Date</label>
                            <div className="input-with-icon">
                                <Calendar size={18} className="input-icon-left" />
                                <input type="date" className="book-form-input"
                                    value={form.publishedDate} onChange={e => update('publishedDate', e.target.value)} required />
                            </div>
                        </div>
                    </div>

                    <div className="book-form-actions">
                        <Link to="/books" className="btn-cancel">
                            <ArrowLeft size={18} /> Discard Changes
                        </Link>
                        <button type="submit" className="btn-primary-custom" disabled={loading}>
                            {loading ? 'Saving...' : <><Save size={20} /> Save Changes</>}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditBook;
