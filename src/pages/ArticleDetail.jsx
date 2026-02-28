import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { articlesApi } from '../api/endpoints';

const PROVIDER_LABELS = { newsapi: 'NewsAPI', guardian: 'The Guardian', nytimes: 'New York Times' };

export default function ArticleDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        articlesApi.show(id)
            .then(r => setArticle(r.data.data))
            .catch(() => setError('Article not found.'))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <div className="spinner-wrap"><div className="spinner"></div></div>;
    if (error) return <div className="container page"><div className="alert alert-error">{error}</div></div>;
    if (!article) return null;

    const date = article.published_at
        ? new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeStyle: 'short' }).format(new Date(article.published_at))
        : '';

    return (
        <div className="container page">
            <div className="article-detail">
                <button className="detail-back" onClick={() => navigate(-1)}>← Back</button>

                {article.url_to_image && (
                    <img className="detail-image" src={article.url_to_image} alt={article.title} />
                )}

                <div className="detail-meta">
                    <span className="badge badge-provider">{PROVIDER_LABELS[article.api_provider] || article.api_provider}</span>
                    {article.category && <span className="badge badge-category">{article.category}</span>}
                    <span className="badge badge-source">{article.source_name}</span>
                    {date && <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginLeft: 'auto' }}>{date}</span>}
                </div>

                <h1 className="detail-title">{article.title}</h1>

                {article.author && (
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '24px' }}>
                        ✍️ {article.author}
                    </p>
                )}

                {article.description && <p className="detail-desc">{article.description}</p>}
                {article.content && <div className="detail-content">{article.content}</div>}

                <a href={article.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary detail-link">
                    Read Full Article ↗
                </a>
            </div>
        </div>
    );
}
