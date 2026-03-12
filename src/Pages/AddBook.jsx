import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { BookMarked, Plus, X, User, DollarSign, Hash, Calendar, Book, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../api/axios';
import '../styles/BookForm.css';

const AddBook = () => {
    const [form, setForm] = useState({ title: '', author: '', isbn: '', price: '', publishedDate: '' });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/books', form);
            toast.success('Publication successfully added to the catalog.', {
                style: { borderRadius: '16px', background: '#0f172a', color: '#fff', padding: '18px', borderLeft: '4px solid #10b981' }
            });
            navigate('/books');
        } catch (err) {
            const errors = err.response?.data?.errors;
            const msg = errors ? Object.values(errors)[0][0] : (err.response?.data?.message || 'Submission failed. Please review the form.');
            toast.error(msg, { style: { borderRadius: '14px', borderLeft: '4px solid #ef4444' } });
        } finally {
            setLoading(false);
        }
    };

    const update = (field, val) => setForm(f => ({ ...f, [field]: val }));

    return (
        <div className="book-form-page page-wrapper">
            {/* Banner */}
            <div className="book-form-banner" data-aos="fade-down">
                <div className="book-form-banner-content">
                    <div className="book-form-banner-tag"><BookMarked size={14} /> New Entry</div>
                    <h1>Add Publication</h1>
                    <p>Register a new title to the official BookStand library catalog.</p>
                </div>
            </div>

            {/* Form Card */}
            <div className="book-form-card" data-aos="fade-up">
                {/* Header */}
                <div className="book-form-section-title">
                    <div className="book-form-icon-wrap"><Plus size={28} /></div>
                    <div>
                        <h2>Publication Details</h2>
                        <p>Fill in all required fields to register the new title.</p>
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
                                <input type="text" className="book-form-input" placeholder="e.g. F. Scott Fitzgerald"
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
                                <input type="number" className="book-form-input" placeholder="e.g. 24.99"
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
                            <ArrowLeft size={18} /> Cancel
                        </Link>
                        <button type="submit" className="btn-primary-custom" disabled={loading}>
                            {loading ? 'Registering...' : <><Plus size={20} /> Add to Catalog</>}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddBook;
