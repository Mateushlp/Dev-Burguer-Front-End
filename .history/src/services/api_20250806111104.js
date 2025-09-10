import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:3001',
});

// Interceptor que adiciona o token atualizado a cada requisição
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token'); // pega o token a cada requisição
  if (token) {
    config.headers.authorization = `Bearer ${token}`;
  }
  return config;
});
