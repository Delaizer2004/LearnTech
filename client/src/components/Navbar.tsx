import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { useTranslation } from '../hooks/useTranslation';
import { Code2, LogIn, LogOut, BookMarked, Trophy } from 'lucide-react';


export default function Navbar() {
  const { user, logout } = useAuthStore();
  const { t } = useTranslation();

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md border-b transition-colors duration-300 
      bg-white/80 border-gray-200 
      dark:bg-[#0d1117]/80 dark:border-gray-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Логотип */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-blue-600 p-1.5 rounded-lg group-hover:bg-blue-500 transition">
              <Code2 className="text-white h-6 w-6" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">
              CodeMaster
            </span>
          </Link>

          {/* Права частина */}
          <div className="flex items-center gap-4">

            {/* ЛІДЕРБОРД - БАЧАТЬ ВСІ */}
            <Link 
                to="/leaderboard"
                className="hidden md:flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-yellow-600 dark:text-gray-300 dark:hover:text-yellow-400 transition">
                <Trophy size={18} />
                {t('leaderboard')}
            </Link>
            {user ? (
              <div className="flex items-center gap-4">
                {/* --- НОВА КНОПКА "МОЇ КУРСИ" --- */}
                <Link 
                   to="/my-courses"
                   className="hidden md:flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition"
                >
                   <BookMarked size={18} />
                   {t('myCourses')}
                </Link>

                <Link to="/profile" className="flex items-center gap-2 hover:opacity-80 transition group">
                   {/* Аватарка */}
                   <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-300 dark:border-gray-600 group-hover:border-blue-500 transition">
                     <img 
                       src={user.avatar 
                         ? `http://localhost:3000${user.avatar}` 
                         : `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random&color=fff`} 
                       alt={user.name}
                       className="w-full h-full object-cover"
                     />
                   </div>
                   <span className="hidden md:flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                     {user.name}
                   </span>
                </Link>

                <button 
                  onClick={logout}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm rounded-md transition
                     text-red-500 hover:bg-red-50 
                     dark:text-red-400 dark:hover:bg-red-900/20"
                >
                  <LogOut size={16} /> <span className="hidden sm:inline">{t('logout')}</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link 
                  to="/login" 
                  className="font-medium text-sm transition
                     text-gray-700 hover:text-black 
                     dark:text-gray-300 dark:hover:text-white"
                >
                  {t('login')}
                </Link>
                <Link 
                  to="/register" 
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition shadow-lg shadow-blue-500/20"
                >
                  <LogIn size={16} /> {t('start')}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}