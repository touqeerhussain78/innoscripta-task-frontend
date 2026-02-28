import { useState, useEffect } from 'react';
import { articlesApi } from '../api/endpoints';

const PROVIDERS = [
    { value: '', label: 'All Providers' },
    { value: 'newsapi', label: '🔵 NewsAPI' },
    { value: 'guardian', label: '🟣 The Guardian' },
    { value: 'nytimes', label: '⬛ NY Times' },
];

const SORT_OPTIONS = [
    { value: 'published_at', label: 'Newest First' },
    { value: 'title', label: 'Title A–Z' },
];

export default function ArticleFilters({ params, onChange }) {
    const [categories, setCategories] = useState([]);
    const [localQ, setLocalQ] = useState(params.q || '');

    useEffect(() => {
        articlesApi.categories().then(r => setCategories(r.data.data || [])).catch(() => { });
    }, []);

    // Debounce search input
    useEffect(() => {
        const t = setTimeout(() => { if (localQ !== params.q) onChange({ q: localQ, page: 1 }); }, 500);
        return () => clearTimeout(t);
    }, [localQ]);

    const set = (key, value) => onChange({ [key]: value, page: 1 });

    return (
        <div className="filters-bar">
            {/* Search */}
            <div className="filter-group filter-search">
                <label className="filter-label">Search Articles</label>
                <div className="search-wrapper">
                    <span className="search-icon">🔍</span>
                    <input
                        className="filter-input"
                        placeholder="Keywords, topics, events…"
                        value={localQ}
                        onChange={e => setLocalQ(e.target.value)}
                        style={{ paddingLeft: '36px' }}
                    />
                </div>
            </div>

            {/* Provider */}
            <div className="filter-group">
                <label className="filter-label">Source</label>
                <select className="filter-select" value={params.provider || ''} onChange={e => set('provider', e.target.value)}>
                    {PROVIDERS.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
                </select>
            </div>

            {/* Category */}
            <div className="filter-group">
                <label className="filter-label">Category</label>
                <select className="filter-select" value={params.category || ''} onChange={e => set('category', e.target.value)}>
                    <option value="">All Categories</option>
                    {categories.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
                </select>
            </div>

            {/* Date From */}
            <div className="filter-group">
                <label className="filter-label">From Date</label>
                <input type="date" className="filter-input" value={params.from || ''} onChange={e => set('from', e.target.value)} />
            </div>

            {/* Date To */}
            <div className="filter-group">
                <label className="filter-label">To Date</label>
                <input type="date" className="filter-input" value={params.to || ''} onChange={e => set('to', e.target.value)} />
            </div>

            {/* Sort */}
            <div className="filter-group">
                <label className="filter-label">Sort By</label>
                <select className="filter-select" value={params.sort || 'published_at'} onChange={e => set('sort', e.target.value)}>
                    {SORT_OPTIONS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
            </div>

            {/* Reset */}
            <div className="filters-actions">
                <button className="btn btn-ghost btn-sm" onClick={() => { setLocalQ(''); onChange({ q: '', provider: '', category: '', from: '', to: '', sort: 'published_at', page: 1 }); }}>
                    Reset
                </button>
            </div>
        </div>
    );
}
