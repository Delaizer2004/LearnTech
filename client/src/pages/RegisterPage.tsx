import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios'
import { useAuthStore } from '../store/useAuthStore';
import { Loader2, User, Mail, Lock } from 'lucide-react';

export default function RegisterPage() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // 1. Відправляємо дані на сервер
      const response = await api.post('/auth/register', formData);
      
      // 2. Отримуємо токен і юзера
      const { access_token, user } = response.data;
      
      // 3. Зберігаємо в Zustand і localStorage
      login(access_token, user);

      // 4. Перекидаємо на головну
      navigate('/');
      
    } catch (err: any) {
      setError(err.response?.data?.message || 'Помилка реєстрації');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0d1117] text-white p-4">
      <div className="w-full max-w-md bg-[#161b22] p-8 rounded-xl border border-gray-800 shadow-2xl">
        <h1 className="text-3xl font-bold text-center mb-2">Створити акаунт 🚀</h1>
        <p className="text-gray-400 text-center mb-8">Почніть навчання вже сьогодні</p>

        {error && (
          <div className="bg-red-900/20 border border-red-800 text-red-400 p-3 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-400">Ім'я</label>
            <div className="relative">
              <User size={18} className="absolute left-3 top-3 text-gray-500" />
              <input 
                type="text" 
                required
                className="w-full bg-[#0d1117] border border-gray-700 rounded-lg py-2.5 pl-10 px-4 focus:outline-none focus:border-blue-500 transition"
                placeholder="Ваше ім'я"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-400">Email</label>
            <div className="relative">
              <Mail size={18} className="absolute left-3 top-3 text-gray-500" />
              <input 
                type="email" 
                required
                className="w-full bg-[#0d1117] border border-gray-700 rounded-lg py-2.5 pl-10 px-4 focus:outline-none focus:border-blue-500 transition"
                placeholder="name@example.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-400">Пароль</label>
            <div className="relative">
              <Lock size={18} className="absolute left-3 top-3 text-gray-500" />
              <input 
                type="password" 
                required
                className="w-full bg-[#0d1117] border border-gray-700 rounded-lg py-2.5 pl-10 px-4 focus:outline-none focus:border-blue-500 transition"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-lg transition flex justify-center items-center gap-2"
          >
            {isLoading ? <Loader2 className="animate-spin" /> : 'Зареєструватися'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          Вже є акаунт?{' '}
          <Link to="/login" className="text-blue-400 hover:underline">Увійти</Link>
        </p>
      </div>
    </div>
  );
}