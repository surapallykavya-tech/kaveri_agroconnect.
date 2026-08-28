import axios from 'axios';
export const api = axios.create({ baseURL: '/api' });
api.interceptors.request.use(config => { const token = localStorage.getItem('agro_token'); if (token) config.headers.Authorization = `Bearer ${token}`; return config; });
export async function getProducts(params = {}) { const { data } = await api.get('/products', { params }); return data; }
