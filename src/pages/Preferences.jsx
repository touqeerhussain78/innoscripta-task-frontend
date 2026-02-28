import { useState, useEffect } from 'react';
import { preferencesApi, articlesApi } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const PROVIDERS = [
    { value: 'newsapi', label: '🔵 NewsAPI' },
    { value: 'guardian', label: '🟣 The Guardian' },
    { value: 'nytimes', label: '⬛ NY Times' },
];

export default function Preferences() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [categories, setCategories] = useState([]);
    const [authors, setAuthors] = useState([]);
    const [prefs, setPrefs] = useState({ preferred_sources: [], preferred_categories: [], preferred_authors: [] });
    const [saving, setSaving] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        if (!user) { navigate('/login'); return; }
        Promise.all([
            preferencesApi.get(),
            articlesApi.categories(),
            articlesApi.authors(),
        ]).then(([p, c, a]) => {
            const data = p.data.data;
            setPrefs({
                preferred_sources: data?.preferred_sources || [],
                preferred_categories: data?.preferred_categories || [],
                preferred_authors: data?.preferred_authors || [],
            });
            setCategories(c.data.data || []);
            setAuthors((a.data.data || []).slice(0, 40));
        });
    }, [user]);

    const toggle = (key, val) => setPrefs(p => {
        const arr = p[key] || [];
        return { ...p, [key]: arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val] };
    });

    const save = async () => {
        setSaving(true); setSuccess(false);
        try {
            await preferencesApi.update(prefs);
            setSuccess(true);
            setTimeout(() => setSuccess(false), 3000);
        } finally {
            setSaving(false);
        }
    };

    const Chip = ({ value, pref }) => (
        <button type="button"
            className={`chip ${(prefs[pref] || []).includes(value) ? 'selected' : ''}`}
            onClick={() => toggle(pref, value)}
        >{value}</button>
    );

    return (
        <div className="container page">
            <div className="prefs-page">
                <div className="section-header" style={{ marginBottom: 32 }}>
                    <div>
                        <h1 className="section-title" style={{ fontSize: '1.8rem' }}>⚙️ My Preferences</h1>
                        <p style={{ color: 'var(--text-secondary)', marginTop: 6, fontSize: '0.9rem' }}>
                            Customise your personalised news feed
                        </p>
                    </div>
                    <div style={{ display: 'flex', gap: 10 }}>
                        <button className="btn btn-ghost" onClick={() => preferencesApi.reset().then(() => setPrefs({ preferred_sources: [], preferred_categories: [], preferred_authors: [] }))}>
                            Reset
                        </button>
                        <button className="btn btn-primary" onClick={save} disabled={saving}>
                            {saving ? 'Saving…' : '💾 Save Preferences'}
                        </button>
                    </div>
                </div>

                {success && <div className="alert alert-success">✅ Preferences saved! Your feed will update automatically.</div>}

                {/* Sources */}
                <div className="card prefs-section" style={{ padding: 28, marginBottom: 20 }}>
                    <div className="prefs-section-title">📡 Preferred News Sources</div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginBottom: 16 }}>
                        Select which providers appear in your personalised feed
                    </p>
                    <div className="chip-group">
                        {PROVIDERS.map(p => <Chip key={p.value} value={p.value} pref="preferred_sources" />)}
                    </div>
                </div>

                {/* Categories */}
                <div className="card prefs-section" style={{ padding: 28, marginBottom: 20 }}>
                    <div className="prefs-section-title">🏷️ Preferred Categories</div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginBottom: 16 }}>
                        Choose the topics that interest you most
                    </p>
                    <div className="chip-group">
                        {categories.map(c => <Chip key={c} value={c} pref="preferred_categories" />)}
                    </div>
                </div>

                {/* Authors */}
                {authors.length > 0 && (
                    <div className="card prefs-section" style={{ padding: 28 }}>
                        <div className="prefs-section-title">✍️ Preferred Authors</div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginBottom: 16 }}>
                            Follow writers you love
                        </p>
                        <div className="chip-group">
                            {authors.map(a => <Chip key={a} value={a} pref="preferred_authors" />)}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
