import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';

// Створюємо екземпляр axios з базовою URL
const api = axios.create({
  baseURL: 'http://localhost:3000',
});

// Додаємо "перехоплювач" (interceptor)
api.interceptors.request.use((config) => {
  // Дістаємо токен зі Zustand стору
  const token = useAuthStore.getState().token;
  
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  return config;
});

export default api;