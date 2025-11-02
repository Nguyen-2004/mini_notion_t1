import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Set auth token header
export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common['x-auth-token'] = token;
  } else {
    delete api.defaults.headers.common['x-auth-token'];
  }
};

// Auth API
export const loginUser = (userData) => api.post('/auth/login', userData);
export const registerUser = (userData) => api.post('/auth/register', userData);

// Pages API
export const getPages = () => api.get('/pages');
export const getPage = (id) => api.get(`/pages/${id}`);
export const createPage = (pageData) => api.post('/pages', pageData);
export const updatePage = (id, pageData) => api.put(`/pages/${id}`, pageData);
export const deletePage = (id) => api.delete(`/pages/${id}`);

// SubPages API
export const getSubPages = (pageId) => api.get(`/subpages/page/${pageId}`);
export const getSubPage = (id) => api.get(`/subpages/${id}`);
export const createSubPage = (subPageData) => api.post('/subpages', subPageData);
export const updateSubPage = (id, subPageData) => api.put(`/subpages/${id}`, subPageData);
export const deleteSubPage = (id) => api.delete(`/subpages/${id}`);

export default api;