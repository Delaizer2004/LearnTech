import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/axios';
import { useTranslation } from '../hooks/useTranslation';
import { useAuthStore } from '../store/useAuthStore';
import { getLocalized } from '../utils/localize';
import { ArrowRight, BookOpen, Loader2, PlayCircle, BarChart3 } from 'lucide-react';

export default function MyCoursesPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { t, language } = useTranslation();
  const { user } = useAuthStore();

  useEffect(() => {
    if (user) {
      api.get('/courses/my')
        .then((res) => setCourses(res.data))
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [user]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-[#0d1117] text-gray-900 dark:text-white">
        <Loader2 className="animate-spin mr-2"/> {t('loading')}
    </div>
  );

  return (
    <div className="min-h-screen font-sans transition-colors duration-300 bg-gray-50 text-gray-900 dark:bg-[#0d1117] dark:text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <BookOpen className="text-blue-600 dark:text-blue-400" />
            {t('myCourses')}
        </h1>

        {courses.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-[#161b22] rounded-2xl border border-gray-200 dark:border-gray-800">
             <h3 className="text-xl font-bold mb-4">{t('noCoursesYet')}</h3>
             <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition font-bold">
                {t('browseCourses')} <ArrowRight size={18}/>
             </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => {
              const localizedTitle = getLocalized(course, language, 'title');
              const percent = course.progressPercent;

              return (
                <div key={course.id} className="flex flex-col bg-white dark:bg-[#161b22] border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  
                  {/* Верхня частина картки */}
                  <div className="p-6 flex-1">
                     <div className="flex justify-between items-start mb-4">
                        <span className="px-3 py-1 text-xs font-bold uppercase rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                            {course.level}
                        </span>
                     </div>
                     
                     <h3 className="text-xl font-bold mb-2 line-clamp-2">
                         {localizedTitle}
                     </h3>

                     {/* Прогрес бар */}
                     <div className="mt-6">
                        <div className="flex justify-between text-sm mb-2 text-gray-600 dark:text-gray-400 font-medium">
                            <span>{t('progress')}</span>
                            <span>{percent}% ({course.completedLessons}/{course.totalLessons})</span>
                        </div>
                        <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-green-500 transition-all duration-1000 ease-out"
                                style={{ width: `${percent}%` }}
                            />
                        </div>
                     </div>
                  </div>

                  {/* Кнопки */}
                  <div className="p-4 bg-gray-50 dark:bg-[#0d1117]/50 border-t border-gray-200 dark:border-gray-800 flex gap-3">
                      {/* Кнопка "Деталі" */}
                      <Link 
                        to={`/course/${course.slug}`}
                        className="flex-1 flex justify-center items-center gap-2 py-2.5 rounded-lg text-sm font-bold border border-gray-300 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-800 transition"
                      >
                         <BarChart3 size={16}/> {t('courseDetails')}
                      </Link>

                      {/* Кнопка "Продовжити" (прямо в завдання) */}
                      <Link 
                        to={`/course/${course.slug}/learn`}
                        className="flex-1 flex justify-center items-center gap-2 py-2.5 rounded-lg text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white transition shadow-lg shadow-blue-500/20"
                      >
                         <PlayCircle size={16}/> {t('continueLearning')}
                      </Link>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}