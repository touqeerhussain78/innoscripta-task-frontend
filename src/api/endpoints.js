import api from './client';

export const authApi = {
    register: (data) => api.post('/auth/register', data),
    login: (data) => api.post('/auth/login', data),
    logout: () => api.post('/auth/logout'),
    me: () => api.get('/auth/me'),
};

export const articlesApi = {
    list: (params) => api.get('/articles', { params }),
    show: (id) => api.get(`/articles/${id}`),
    categories: () => api.get('/articles/categories'),
    authors: () => api.get('/articles/authors'),
    personalized: (params) => api.get('/articles/personalized', { params }),
};

export const sourcesApi = {
    list: (params) => api.get('/sources', { params }),
    providers: () => api.get('/providers'),
};

export const preferencesApi = {
    get: () => api.get('/preferences'),
    update: (data) => api.put('/preferences', data),
    reset: () => api.delete('/preferences'),
};
