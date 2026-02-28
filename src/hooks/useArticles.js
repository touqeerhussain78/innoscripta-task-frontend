import { useState, useEffect, useCallback } from 'react';
import { articlesApi } from '../api/endpoints';

export function useArticles(initialParams = {}) {
    const [articles, setArticles] = useState([]);
    const [meta, setMeta] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [params, setParams] = useState(initialParams);

    const fetch = useCallback(async (overrideParams) => {
        setLoading(true);
        setError(null);
        try {
            const query = overrideParams ?? params;
            const { data } = await articlesApi.list(query);
            setArticles(data.data);
            setMeta({ current_page: data.current_page, last_page: data.last_page, total: data.total });
        } catch (e) {
            setError(e.response?.data?.message || 'Failed to load articles.');
        } finally {
            setLoading(false);
        }
    }, [params]);

    useEffect(() => { fetch(); }, [params]);

    return { articles, meta, loading, error, params, setParams, refetch: fetch };
}
