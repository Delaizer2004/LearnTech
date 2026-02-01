import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/axios';
import { useTranslation } from '../hooks/useTranslation';
import { getLocalized } from '../utils/localize';
import { BookOpen, CheckCircle, Clock, BarChart, ChevronRight, PlayCircle, Star, Loader2 } from 'lucide-react';

export default function CourseInfoPage() {
  const { slug } = useParams();
  const [course, setCourse] = useState<any>(null);
  const { t, language } = useTranslation();

  useEffect(() => {
    api.get(`/courses/${slug}`).then(res => setCourse(res.data));
  }, [slug]);

  if (!course) return (
    <div className="min-h-screen flex items-center justify-center transition-colors duration-300
       bg-white text-gray-900 
       dark:bg-[#0d1117] dark:text-white"
    >
       <Loader2 className="animate-spin mr-2"/> {t('loading')}
    </div>
  );

  // ЛОКАЛІЗАЦІЯ
  const title = getLocalized(course, language, 'title');
  const desc = getLocalized(course, language, 'description');
  const detailedDesc = getLocalized(course, language, 'detailedDescription');
  
  const learnString = getLocalized(course, language, 'whatYouWillLearn');
  const learnList = learnString?.split('\n') || [];

  const outcomesString = getLocalized(course, language, 'outcomes');
  const outcomesList = outcomesString?.split('\n') || [];

  return (
    <div className="min-h-screen font-sans transition-colors duration-300
       bg-gray-50 text-gray-900 
       dark:bg-[#0d1117] dark:text-white"
    >
      <Navbar />

      <div className="border-b py-16 transition-colors duration-300
         bg-white border-gray-200 
         dark:bg-[#161b22] dark:border-gray-800"
      >
        <div className="max-w-5xl mx-auto px-4">
           <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-1">
                 <div className="flex gap-2 mb-4">
                    <span className="px-3 py-1 text-xs font-bold uppercase rounded-full border 
                       bg-blue-50 text-blue-600 border-blue-200
                       dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800"
                    >
                      {course.level}
                    </span>
                    <span className="px-3 py-1 text-xs font-bold uppercase rounded-full border flex items-center gap-1
                       bg-gray-100 text-gray-600 border-gray-200
                       dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700"
                    >
                      <Clock size={12}/> {course.duration}
                    </span>
                 </div>
                 
                 <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight
                    text-gray-900 dark:text-white"
                 >
                   {title}
                 </h1>
                 <p className="text-xl leading-relaxed mb-8
                    text-gray-600 dark:text-gray-400"
                 >
                   {desc}
                 </p>

                 <div className="flex items-center gap-4">
                    <Link 
                      to={`/course/${slug}/learn`} 
                      className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition shadow-lg shadow-blue-500/20 flex items-center gap-2"
                    >
                      <PlayCircle size={20} /> {t('startLearning')}
                    </Link>
                 </div>
              </div>

              <div className="hidden md:block w-1/3 p-6 rounded-xl border transition-colors duration-300
                 bg-gray-50 border-gray-200
                 dark:bg-[#0d1117] dark:border-gray-800"
              >
                  <h3 className="font-bold mb-4 uppercase text-xs tracking-wider
                     text-gray-500 dark:text-gray-400"
                  >
                     {t('courseContains')}
                  </h3>
                  <ul className="space-y-3 text-sm">
                      <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                          <BookOpen size={18} className="text-blue-500 dark:text-blue-400"/> {course.lessons?.length || 0} {t('lessonsCount')}
                      </li>
                      <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                          <CheckCircle size={18} className="text-green-500 dark:text-green-400"/> {t('practicalTasks')}
                      </li>
                      <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                          <Star size={18} className="text-yellow-500 dark:text-yellow-400"/> {t('certificate')}
                      </li>
                  </ul>
              </div>
           </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          
          <div className="md:col-span-2 space-y-12">
              
              <section>
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-2
                     text-gray-900 dark:text-white"
                  >
                      <BookOpen className="text-blue-500"/> {t('aboutCourse')}
                  </h2>
                  <div className="prose max-w-none whitespace-pre-wrap leading-relaxed
                     prose-slate dark:prose-invert"
                  >
                      {detailedDesc}
                  </div>
              </section>

              <section>
                  <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">{t('whatYouLearn')}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {learnList.map((item: string, idx: number) => (
                          <div key={idx} className="flex items-start gap-3">
                              <CheckCircle className="text-green-500 mt-1 flex-shrink-0" size={18} />
                              <span className="text-gray-700 dark:text-gray-300">{item}</span>
                          </div>
                      ))}
                  </div>
              </section>

              <section>
                  <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">{t('program')}</h2>
                  <div className="border rounded-xl overflow-hidden transition-colors duration-300
                     border-gray-200 dark:border-gray-800"
                  >
                      {course.lessons?.map((lesson: any, idx: number) => (
                          <div key={lesson.id} className="p-4 border-b last:border-0 flex items-center justify-between transition-colors duration-300
                             bg-white border-gray-200 hover:bg-gray-50
                             dark:bg-[#161b22] dark:border-gray-800 dark:hover:bg-[#1c2128]"
                          >
                              <div className="flex items-center gap-4">
                                  <span className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                                     bg-gray-100 text-gray-500
                                     dark:bg-gray-800 dark:text-gray-500"
                                  >
                                      {idx + 1}
                                  </span>
                                  <span className="font-medium text-gray-900 dark:text-gray-200">
                                      {getLocalized(lesson, language, 'title')}
                                  </span>
                              </div>
                              {lesson.testCode && (
                                  <span className="text-xs px-2 py-1 rounded border
                                     bg-blue-50 text-blue-600 border-blue-200
                                     dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800"
                                  >
                                      {t('practice')}
                                  </span>
                              )}
                          </div>
                      ))}
                  </div>
              </section>

          </div>

          <div className="space-y-8">
              <div className="p-6 rounded-xl border sticky top-24 transition-colors duration-300
                 bg-white border-gray-200
                 dark:bg-[#161b22] dark:border-gray-800"
              >
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2
                     text-gray-900 dark:text-white"
                  >
                      <BarChart className="text-purple-500 dark:text-purple-400"/> {t('perspectives')}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{t('perspectivesDesc')}</p>
                  <ul className="space-y-3">
                      {outcomesList.map((job: string, idx: number) => (
                          <li key={idx} className="flex items-center justify-between p-3 rounded-lg border transition-colors duration-300
                             bg-gray-50 border-gray-200
                             dark:bg-[#0d1117] dark:border-gray-800"
                          >
                              <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{job}</span>
                              <ChevronRight size={16} className="text-gray-400"/>
                          </li>
                      ))}
                  </ul>
              </div>
          </div>

      </div>
    </div>
  );
}