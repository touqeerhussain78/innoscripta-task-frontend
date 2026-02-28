import { useNavigate } from 'react-router-dom';

const PROVIDER_LABELS = { newsapi: 'NewsAPI', guardian: 'Guardian', nytimes: 'NY Times' };
const PROVIDER_EMOJI = { newsapi: '🔵', guardian: '🟣', nytimes: '⬛' };

export default function ArticleCard({ article }) {
    const navigate = useNavigate();

    const date = article.published_at
        ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(article.published_at))
        : '';

    return (
        <div className="card article-card" onClick={() => navigate(`/articles/${article.id}`)} style={{ cursor: 'pointer' }}>
            {article.url_to_image ? (
                <img
                    className="article-card-image"
                    src={article.url_to_image}
                    alt={article.title}
                    onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                />
            ) : null}
            <div className="article-image-placeholder" style={{ display: article.url_to_image ? 'none' : 'flex' }}>📰</div>

            <div className="article-card-body">
                <div className="article-card-meta">
                    <span className="badge badge-provider">
                        {PROVIDER_EMOJI[article.api_provider] || '📰'} {PROVIDER_LABELS[article.api_provider] || article.api_provider}
                    </span>
                    {article.category && <span className="badge badge-category">{article.category}</span>}
                    {date && <span className="article-date">{date}</span>}
                </div>

                <h3 className="article-title">{article.title}</h3>

                {article.description && (
                    <p className="article-desc">{article.description}</p>
                )}

                <div className="article-author">
                    {article.author && (
                        <>
                            <span>✍️</span>
                            <span>{article.author}</span>
                            <span className="article-author-dot"></span>
                        </>
                    )}
                    <span className="badge badge-source">{article.source_name}</span>
                </div>

                <button className="article-read-more">Read Story →</button>
            </div>
        </div>
    );
}
