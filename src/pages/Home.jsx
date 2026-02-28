import { useArticles } from '../hooks/useArticles';
import ArticleCard from '../components/ArticleCard';
import ArticleFilters from '../components/ArticleFilters';
import Pagination from '../components/Pagination';

export default function Home() {
    const { articles, meta, loading, error, params, setParams } = useArticles({ sort: 'published_at', order: 'desc', per_page: 12 });

    const handleFilterChange = (changes) => setParams(prev => ({ ...prev, ...changes }));
    const handlePageChange = (page) => setParams(prev => ({ ...prev, page }));

    return (
        <div>
            {/* Hero */}
            <div className="hero">
                <div className="hero-badge">🌍 Live News Aggregator</div>
                <h1 className="hero-title">
                    Stay Informed with<br /><span className="gradient">NewsPulse</span>
                </h1>
                <p className="hero-sub">
                    Real-time articles from NewsAPI, The Guardian & NY Times — filtered, searchable, and personalized for you.
                </p>
                <div className="stats-row">
                    <div className="stat-item">
                        <div className="stat-value">3</div>
                        <div className="stat-label">Sources</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-value">23</div>
                        <div className="stat-label">Categories</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-value">Hourly</div>
                        <div className="stat-label">Updates</div>
                    </div>
                </div>
            </div>

            <div className="container page" style={{ paddingTop: 0 }}>
                <ArticleFilters params={params} onChange={handleFilterChange} />

                <div className="section-header">
                    <h2 className="section-title">Latest Articles</h2>
                    {meta && <span className="section-count">{meta.total?.toLocaleString()} articles</span>}
                </div>

                {loading && (
                    <div className="spinner-wrap"><div className="spinner"></div></div>
                )}
                {error && <div className="alert alert-error">⚠️ {error}</div>}

                {!loading && !error && articles.length === 0 && (
                    <div className="empty-state">
                        <div className="empty-icon">🔍</div>
                        <div className="empty-title">No articles found</div>
                        <div className="empty-sub">Try adjusting your search or filters</div>
                    </div>
                )}

                {!loading && articles.length > 0 && (
                    <div className="articles-grid">
                        {articles.map(a => <ArticleCard key={a.id} article={a} />)}
                    </div>
                )}

                <Pagination meta={meta} onPageChange={handlePageChange} />
            </div>
        </div>
    );
}
