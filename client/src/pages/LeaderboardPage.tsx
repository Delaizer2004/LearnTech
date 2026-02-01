import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axios';
import { useTranslation } from '../hooks/useTranslation';
import { getLocalized } from '../utils/localize';
import { Trophy, Medal, User, Loader2, Crown } from 'lucide-react';

export default function LeaderboardPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { t, language } = useTranslation();

  useEffect(() => {
    api.get('/courses/leaderboard')
      .then((res) => setData(res.data))
      .finally(() => setLoading(false));
  }, []);

  const getMedalColor = (index: number) => {
    switch (index) {
      case 0: return "text-yellow-400"; // Gold
      case 1: return "text-gray-400";   // Silver
      case 2: return "text-orange-400"; // Bronze
      default: return "text-gray-600 dark:text-gray-500";
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-[#0d1117] text-gray-900 dark:text-white">
        <Loader2 className="animate-spin mr-2"/> {t('loading')}
    </div>
  );

  return (
    <div className="min-h-screen font-sans transition-colors duration-300 bg-gray-50 text-gray-900 dark:bg-[#0d1117] dark:text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold mb-4 flex justify-center items-center gap-3">
                <Trophy className="text-yellow-500 w-10 h-10" />
                {t('leaderboard')}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">{t('topStudents')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {data.map((item, idx) => {
            const courseTitle = getLocalized(item.course, language, 'title');
            
            return (
              <div key={idx} className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xl overflow-hidden flex flex-col">
                {/* Заголовок картки */}
                <div className="p-6 border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-[#0d1117]/50 flex items-center justify-between">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <Crown size={20} className="text-blue-500"/>
                        {courseTitle}
                    </h2>
                </div>

                {/* Список лідерів */}
                <div className="flex-1 p-0">
                    {item.leaders.length === 0 ? (
                        <div className="p-8 text-center text-gray-500">{t('noLeaders')}</div>
                    ) : (
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="text-xs font-bold uppercase text-gray-500 border-b border-gray-200 dark:border-gray-800">
                                    <th className="px-6 py-3 w-16 text-center">#</th>
                                    <th className="px-6 py-3">{t('student')}</th>
                                    <th className="px-6 py-3 text-right">{t('score')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {item.leaders.map((leader: any, i: number) => (
                                    <tr key={i} className="border-b border-gray-100 dark:border-gray-800/50 last:border-0 hover:bg-gray-50 dark:hover:bg-[#1c2128] transition">
                                        <td className="px-6 py-4 text-center font-bold text-lg">
                                            {i < 3 ? (
                                                <Medal className={`${getMedalColor(i)} mx-auto`} size={24} />
                                            ) : (
                                                <span className="text-gray-400">#{i + 1}</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-10 h-10 rounded-full overflow-hidden border-2 ${i === 0 ? 'border-yellow-400' : 'border-gray-200 dark:border-gray-700'}`}>
                                                    <img 
                                                        src={leader.avatar 
                                                            ? `http://localhost:3000${leader.avatar}` 
                                                            : `https://ui-avatars.com/api/?name=${encodeURIComponent(leader.name)}&background=random&color=fff`} 
                                                        alt={leader.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <span className={`font-medium ${i === 0 ? 'text-yellow-600 dark:text-yellow-400 font-bold' : ''}`}>
                                                    {leader.name}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                                                {leader.score} {t('score')}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}