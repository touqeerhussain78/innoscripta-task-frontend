import { useState, useEffect, useCallback } from 'react';
import { articlesApi } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import ArticleCard from '../components/ArticleCard';
import Pagination from '../components/Pagination';

export default function PersonalizedFeed() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [articles, setArticles] = useState([]);
    const [meta, setMeta] = useState(null);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);

    const load = useCallback(async (p = 1) => {
        setLoading(true);
        try {
            const { data } = await articlesApi.personalized({ page: p, per_page: 12, sort: 'published_at', order: 'desc' });
            setArticles(data.data);
            setMeta({ current_page: data.current_page, last_page: data.last_page, total: data.total });
        } catch {
            // handled below
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (!user) { navigate('/login'); return; }
        load(page);
    }, [user, page]);

    return (
        <div className="container page">
            {/* Header */}
            <div style={{ marginBottom: 36 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                    <div>
                        <h1 style={{ fontSize: 'clamp(1.5rem,4vw,2rem)', fontWeight: 900, letterSpacing: '-0.5px' }}>
                            ✨ Your Feed
                        </h1>
                        <p style={{ color: 'var(--text-secondary)', marginTop: 6, fontSize: '0.9rem' }}>
                            Curated articles based on your preferences
                        </p>
                    </div>
                    <button className="btn btn-ghost" onClick={() => navigate('/preferences')}>
                        ⚙️ Edit Preferences
                    </button>
                </div>
            </div>

            {loading && <div className="spinner-wrap"><div className="spinner"></div></div>}

            {!loading && articles.length === 0 && (
                <div className="empty-state">
                    <div className="empty-icon">🎯</div>
                    <div className="empty-title">No personalised articles yet</div>
                    <div className="empty-sub" style={{ marginBottom: 24 }}>
                        Set up your preferences to see articles tailored to you
                    </div>
                    <button className="btn btn-primary" onClick={() => navigate('/preferences')}>
                        Set Preferences →
                    </button>
                </div>
            )}

            {!loading && articles.length > 0 && (
                <>
                    <div className="section-header">
                        <span className="section-title">Recommended for you</span>
                        {meta && <span className="section-count">{meta.total?.toLocaleString()} articles</span>}
                    </div>
                    <div className="articles-grid">
                        {articles.map(a => <ArticleCard key={a.id} article={a} />)}
                    </div>
                    <Pagination meta={meta} onPageChange={(p) => { setPage(p); load(p); }} />
                </>
            )}
        </div>
    );
}
