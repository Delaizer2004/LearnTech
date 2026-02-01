import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios'
import { useAuthStore } from '../store/useAuthStore';
import { Loader2, Mail, Lock } from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await api.post('/auth/login', formData);
      const { access_token, user } = response.data;
      
      login(access_token, user);
      navigate('/');
      
    } catch (err: any) {
      setError(err.response?.data?.message || 'Невірний логін або пароль');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0d1117] text-white p-4">
      <div className="w-full max-w-md bg-[#161b22] p-8 rounded-xl border border-gray-800 shadow-2xl">
        <h1 className="text-3xl font-bold text-center mb-2">З поверненням! 👋</h1>
        <p className="text-gray-400 text-center mb-8">Продовжуйте навчання</p>

        {error && (
          <div className="bg-red-900/20 border border-red-800 text-red-400 p-3 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-400">Email</label>
            <div className="relative">
              <Mail size={18} className="absolute left-3 top-3 text-gray-500" />
              <input 
                type="email" 
                required
                className="w-full bg-[#0d1117] border border-gray-700 rounded-lg py-2.5 pl-10 px-4 focus:outline-none focus:border-blue-500 transition"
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
            {isLoading ? <Loader2 className="animate-spin" /> : 'Увійти'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          Немає акаунту?{' '}
          <Link to="/register" className="text-blue-400 hover:underline">Зареєструватися</Link>
        </p>
      </div>
    </div>
  );
}