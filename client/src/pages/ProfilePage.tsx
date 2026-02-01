import { useState, useRef } from 'react';
import Navbar from '../components/Navbar';
import { useAuthStore } from '../store/useAuthStore';
import { useTranslation } from '../hooks/useTranslation';
import api from '../api/axios';
import { User, Mail, Camera, Save, Moon, Sun, Globe, Loader2 } from 'lucide-react';

export default function ProfilePage() {
  const { user, updateUser, theme, toggleTheme, language, setLanguage } = useAuthStore();
  const { t } = useTranslation();
  
  // Локальні стани
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Оновлення тексту (ім'я, пошта)
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');
    
    try {
      const res = await api.patch('/users/me', { name, email });
      updateUser(res.data);
      setMessage(t('profileUpdated'));
    } catch (error) {
      setMessage(t('updateError'));
    } finally {
      setIsLoading(false);
    }
  };

  // Завантаження фото
  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await api.patch('/users/avatar', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      updateUser({ avatar: res.data.avatar });
    } catch (error) {
      alert('Error uploading avatar');
    }
  };

  if (!user) return <div className="min-h-screen flex items-center justify-center dark:bg-[#0d1117] dark:text-white">{t('loading')}</div>;

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${theme === 'dark' ? 'bg-[#0d1117] text-white' : 'bg-gray-50 text-gray-900'}`}>
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-8">{t('profileSettings')}</h1>

        <div className={`rounded-2xl p-8 border shadow-xl transition-colors duration-300 ${theme === 'dark' ? 'bg-[#161b22] border-gray-800' : 'bg-white border-gray-200'}`}>
          
          {/* БЛОК АВАТАРКИ */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-blue-500 shadow-lg">
                  <img 
                      src={user.avatar 
                          ? `http://localhost:3000${user.avatar}` 
                          : `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&size=128&background=random&color=fff`} 
                      alt="Avatar" 
                      className="w-full h-full object-cover"
                  />
              </div>
              <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <Camera className="text-white" />
              </div>
            </div>
            <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*"
                onChange={handleAvatarUpload}
            />
            <p className="text-sm text-gray-500 mt-2">{t('changePhoto')}</p>
          </div>

          {/* ФОРМА */}
          <form onSubmit={handleUpdateProfile} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-1 opacity-70">{t('yourName')}</label>
              <div className="relative">
                <User size={18} className="absolute left-3 top-3 opacity-50" />
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full rounded-lg py-2.5 pl-10 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 border transition-colors ${theme === 'dark' ? 'bg-[#0d1117] border-gray-700' : 'bg-gray-50 border-gray-300'}`}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 opacity-70">{t('yourEmail')}</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-3 opacity-50" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full rounded-lg py-2.5 pl-10 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 border transition-colors ${theme === 'dark' ? 'bg-[#0d1117] border-gray-700' : 'bg-gray-50 border-gray-300'}`}
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-lg transition flex justify-center items-center gap-2"
            >
              {isLoading ? <Loader2 className="animate-spin"/> : <Save size={18}/>}
              {t('saveChanges')}
            </button>
            {message && <p className={`text-center text-sm mt-2 font-medium ${message.includes('✅') ? 'text-green-500' : 'text-red-500'}`}>{message}</p>}
          </form>

          <hr className={`my-8 ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`} />

          {/* НАЛАШТУВАННЯ */}
          <h2 className="text-xl font-bold mb-4">{t('appSettings')}</h2>
          
          <div className="space-y-4">
             {/* Тема */}
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    {theme === 'dark' ? <Moon size={20} className="text-purple-400"/> : <Sun size={20} className="text-orange-400"/>}
                    <span>{t('theme')}</span>
                </div>
                <button 
                    onClick={toggleTheme}
                    className={`px-4 py-2 rounded-lg text-sm font-bold border transition ${theme === 'dark' ? 'bg-[#0d1117] border-gray-700 hover:bg-gray-800' : 'bg-gray-100 border-gray-300 hover:bg-gray-200'}`}
                >
                    {theme === 'dark' ? `${t('dark')} 🌙` : `${t('light')} ☀️`}
                </button>
             </div>

             {/* Мова */}
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Globe size={20} className="text-blue-400"/>
                    <span>{t('language')}</span>
                </div>
                <div className="flex gap-2">
                    <button 
                        onClick={() => setLanguage('ua')}
                        className={`px-3 py-1 rounded text-sm font-bold border ${language === 'ua' ? 'bg-blue-600 text-white border-blue-600' : 'opacity-50 border-transparent'}`}
                    >
                        UA 🇺🇦
                    </button>
                    <button 
                        onClick={() => setLanguage('en')}
                        className={`px-3 py-1 rounded text-sm font-bold border ${language === 'en' ? 'bg-blue-600 text-white border-blue-600' : 'opacity-50 border-transparent'}`}
                    >
                        EN 🇬🇧
                    </button>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}