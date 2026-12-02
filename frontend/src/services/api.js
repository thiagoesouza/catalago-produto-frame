import axios from 'axios';

export const CHAVE_TOKEN = 'catalogo.token';
export const CHAVE_USUARIO = 'catalogo.usuario';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(CHAVE_TOKEN);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (resposta) => resposta,
  (erro) => {
    const status = erro.response?.status;
    const rotaDeAuth = erro.config?.url?.startsWith('/auth/');

    // token expirado ou invalido: limpa a sessao e manda pro login
    if (status === 401 && !rotaDeAuth) {
      localStorage.removeItem(CHAVE_TOKEN);
      localStorage.removeItem(CHAVE_USUARIO);
      if (window.location.pathname !== '/login') {
        window.location.assign('/login');
      }
    }
    return Promise.reject(erro);
  }
);

export default api;
