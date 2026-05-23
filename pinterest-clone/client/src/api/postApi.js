import api from './axios';

export const getPosts = () => api.get('/posts');
export const getPostById = (id) => api.get(`/posts/${id}`);
export const createPost = (formData) => api.post('/posts', formData);
export const toggleLike = (id) => api.post(`/posts/${id}/like`);
export const toggleSave = (id) => api.post(`/posts/${id}/save`);
