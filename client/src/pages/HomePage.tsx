import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/axios';
import { useTranslation } from '../hooks/useTranslation';
import { getLocalized } from '../utils/localize';
import { ArrowRight, BookOpen, CheckCircle2, Cpu, Globe, Layers, Sparkles, Terminal } from 'lucide-react';

interface Course {
  id: number;
  title: string;
  description: string;
  slug: string;
}

export default function HomePage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const { t, language } = useTranslation(); 

  useEffect(() => {
    api.get('/courses').then((res) => setCourses(res.data));
  }, []);

  const getCourseMeta = (title: string) => {
    if (title.toLowerCase().includes('javascript')) {
      return { icon: <Globe className="text-yellow-500" />, color: 'border-yellow-500/50', tag: 'Frontend' };
    }
    if (title.toLowerCase().includes('python')) {
      return { icon: <Terminal className="text-blue-500" />, color: 'border-blue-500/50', tag: 'Backend' };
    }
    return { icon: <Cpu className="text-purple-500" />, color: 'border-purple-500/50', tag: 'General' };
  };

  return (
    <div className="min-h-screen font-sans selection:bg-blue-500/30 transition-colors duration-300
      bg-gray-50 text-gray-900 
      dark:bg-[#0d1117] dark:text-white"
    >
      <Navbar />

      {/* HERO SECTION */}
      <div className="relative overflow-hidden pt-20 pb-16 lg:pt-32 lg:pb-24">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] rounded-full blur-[120px] -z-10 opacity-50
          bg-blue-200 dark:bg-blue-600/20" 
        />
        
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm mb-6 animate-fade-in-up border
            bg-blue-50 text-blue-700 border-blue-200
            dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800"
          >
            <Sparkles size={14} /> {t('heroBadge')}
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b 
            from-gray-900 to-gray-600
            dark:from-white dark:to-gray-400"
          >
            {t('heroTitle')} <br /> 
            <span className="text-blue-600 dark:text-blue-500">{t('heroTitleHighlight')}</span>
          </h1>
          
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed
            text-gray-600 dark:text-gray-400"
          >
            {t('heroDesc')}
          </p>

          <div className="flex justify-center gap-4">
             <a href="#courses" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg transition shadow-lg shadow-blue-500/30 flex items-center gap-2">
                {t('chooseCourse')} <ArrowRight size={20} />
             </a>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div className="py-12 border-y 
        bg-white border-gray-200
        dark:bg-[#161b22]/50 dark:border-gray-800"
      >
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4 
                  bg-blue-100 text-blue-600
                  dark:bg-blue-900/30 dark:text-blue-400"
                ><Terminal /></div>
                <h3 className="text-xl font-bold mb-2">{t('feature1Title')}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{t('feature1Desc')}</p>
            </div>
            <div className="p-6">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4
                  bg-green-100 text-green-600
                  dark:bg-green-900/30 dark:text-green-400"
                ><CheckCircle2 /></div>
                <h3 className="text-xl font-bold mb-2">{t('feature2Title')}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{t('feature2Desc')}</p>
            </div>
            <div className="p-6">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4
                   bg-purple-100 text-purple-600
                   dark:bg-purple-900/30 dark:text-purple-400"
                ><Layers /></div>
                <h3 className="text-xl font-bold mb-2">{t('feature3Title')}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{t('feature3Desc')}</p>
            </div>
        </div>
      </div>

      {/* COURSES */}
      <div id="courses" className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('ourCourses')}</h2>
            <p className="text-gray-600 dark:text-gray-400">{t('ourCoursesDesc')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => {
            const meta = getCourseMeta(course.title);
            
            // ЛОКАЛІЗАЦІЯ
            const localizedTitle = getLocalized(course, language, 'title');
            const localizedDesc = getLocalized(course, language, 'description');
            
            return (
              <div key={course.id} className="group relative rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl border
                bg-white border-gray-200 hover:border-gray-300
                dark:bg-[#161b22] dark:border-gray-800 dark:hover:border-gray-600"
              >
                <div className={`h-1 w-full bg-gradient-to-r from-transparent via-${meta.tag === 'Frontend' ? 'yellow' : 'blue'}-500 to-transparent opacity-0 group-hover:opacity-100 transition duration-500`} />
                
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div className={`p-3 rounded-xl border ${meta.color.replace('border', 'text')} 
                        bg-gray-50 border-gray-100
                        dark:bg-[#0d1117] dark:border-gray-700`}
                    >
                        {meta.icon}
                    </div>
                    <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full
                       bg-gray-100 text-gray-600
                       dark:bg-gray-800 dark:text-gray-300"
                    >
                        {meta.tag}
                    </span>
                  </div>

                  {/* ЛОКАЛІЗОВАНИЙ ЗАГОЛОВОК */}
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-500 transition">
                    {localizedTitle}
                  </h3>
                  
                  {/* ЛОКАЛІЗОВАНИЙ ОПИС */}
                  <p className="text-sm leading-relaxed mb-6 line-clamp-3
                     text-gray-600 dark:text-gray-400"
                  >
                    {localizedDesc}
                  </p>

                  <div className="space-y-3 mb-8">
                     <div className="flex items-center gap-2 text-sm text-gray-500">
                        <BookOpen size={16}/> <span>{t('theoryPractice')}</span>
                     </div>
                     <div className="flex items-center gap-2 text-sm text-gray-500">
                        <CheckCircle2 size={16}/> <span>{t('certificate')}</span>
                     </div>
                  </div>

                  <Link 
                    to={`/course/${course.slug}`} 
                    className="block w-full text-center font-bold py-3 rounded-xl transition-all border
                      bg-gray-50 text-gray-900 border-gray-200 hover:bg-blue-600 hover:text-white hover:border-blue-600
                      dark:bg-[#21262d] dark:text-white dark:border-gray-700 dark:hover:bg-blue-600 dark:hover:border-blue-500"
                  >
                    {t('goToCourse')}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <footer className="py-12 text-center text-sm border-t
         bg-gray-50 text-gray-500 border-gray-200
         dark:bg-[#0d1117] dark:text-gray-500 dark:border-gray-800"
      >
         <p>&copy; 2024 CodeMaster. {t('footerRights')}</p>
         <p className="mt-2">{t('footerMadeWith')}</p>
      </footer>
    </div>
  );
}