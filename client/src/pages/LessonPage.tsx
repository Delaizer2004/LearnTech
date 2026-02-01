import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../api/axios';
import Editor from "@monaco-editor/react";
import ReactMarkdown from 'react-markdown';
import { Play, CheckCircle, Terminal, Loader2, AlertCircle, ArrowRight, LogIn } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { useAuthStore } from '../store/useAuthStore';
import { useTranslation } from '../hooks/useTranslation';
import { getLocalized } from '../utils/localize';

interface Lesson {
  id: number;
  title: string;
  titleEn?: string;
  content: string;
  contentEn?: string;
  startCode: string;
}

interface Course {
  title: string;
  titleEn?: string;
  lessons: Lesson[];
}

export default function LessonPage() {
  const { slug } = useParams();
  const { user, theme, language } = useAuthStore();
  const { t } = useTranslation();
  
  // СТАНИ
  const [course, setCourse] = useState<Course | null>(null);
  const [completedIds, setCompletedIds] = useState<number[]>([]);
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [code, setCode] = useState("// Loading...");
  const [output, setOutput] = useState<string | null>(null);
  
  // СТАНИ ЗАВАНТАЖЕННЯ
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // 1. ДОДАЙ ЦЮ ФУНКЦІЮ (визначаємо мову за посиланням)
  const getLanguage = () => {
    if (slug?.includes('python')) return 'python';
    if (slug?.includes('cpp')) return 'cpp';
    return 'javascript';
  };
  
  const currentLanguage = getLanguage();

  // ЗАВАНТАЖЕННЯ ДАНИХ
  useEffect(() => {
    const fetchData = async () => {
      try {
        const courseRes = await api.get(`/courses/${slug}`);
        setCourse(courseRes.data);
        
        // Встановлюємо код першого уроку
        if (courseRes.data.lessons?.length > 0) {
          setCode(courseRes.data.lessons[0].startCode);
        }

        // Завантажуємо прогрес, якщо юзер залогінений
        if (user) {
          const progressRes = await api.get(`/progress/${user.id}`);
          const ids = progressRes.data.map((p: any) => p.lessonId);
          setCompletedIds(ids);
        }
      } catch (err) {
        console.error("Error loading data", err);
      }
    };
    fetchData();
  }, [slug, user]);

  // ПЕРЕМИКАННЯ УРОКУ
  const handleSelectLesson = (index: number) => {
    if (!course) return;
    setActiveLessonIndex(index);
    setCode(course.lessons[index].startCode);
    setOutput(null);
    setIsSuccess(false);
    setIsError(false);
  };

  // ЗАПУСК КОДУ (RUN)
  const handleRunCode = async () => {
    setIsLoading(true);
    setOutput(null);
    setIsError(false);
    setIsSuccess(false);

    try {
      const response = await api.post('/execute', { 
        code, 
        language: currentLanguage 
      });
      const result = response.data;
      if (result.stderr) {
        setOutput(result.stderr);
        setIsError(true);
      } else {
        setOutput(result.stdout);
      }
    } catch (error) {
      setOutput("Connection error");
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  // ПЕРЕВІРКА ЗАВДАННЯ (SUBMIT)
  const handleCheckCode = async () => {
    if (!course) return;
    if (!user) {
        setOutput(t('alertLogin'));
        setIsError(true);
        return;
    }
    
    setIsLoading(true);
    setOutput(null);
    setIsError(false);
    setIsSuccess(false);

    try {
      const currentLesson = course.lessons[activeLessonIndex];
      const response = await api.post(`/courses/${currentLesson.id}/check`, { 
          userCode: code,
          language: currentLanguage 
      });
      const result = response.data;
      
      if (result.success) {
        setOutput(result.message);
        setIsSuccess(true);
        
        // Зберігаємо прогрес
        await api.post('/progress/complete', {
            lessonId: currentLesson.id
        });

        if (!completedIds.includes(currentLesson.id)) {
            setCompletedIds([...completedIds, currentLesson.id]);
        }
      } else {
        setOutput(result.message);
        setIsError(true);
      }
    } catch (error) {
      setOutput("Error checking code");
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  if (!course) return (
    <div className="flex h-screen items-center justify-center transition-colors duration-300 bg-white dark:bg-[#0d1117] text-gray-900 dark:text-white">
        <Loader2 className="animate-spin mr-2" /> {t('loading')}
    </div>
  );

  const currentLesson = course.lessons[activeLessonIndex];
  
  // ОТРИМУЄМО ЛОКАЛІЗОВАНІ ТЕКСТИ
  const localizedCourseTitle = getLocalized(course, language, 'title');
  const localizedLessonTitle = getLocalized(currentLesson, language, 'title');
  const localizedLessonContent = getLocalized(currentLesson, language, 'content');

  return (
    <div className="flex h-screen overflow-hidden font-sans transition-colors duration-300 bg-white text-gray-900 dark:bg-[#0d1117] dark:text-white">
      
      {/* SIDEBAR */}
      <Sidebar 
        courseSlug={slug || ''}
        courseTitle={localizedCourseTitle}
        lessons={course.lessons}
        activeLessonId={currentLesson.id}
        completedLessonIds={completedIds}
        onSelectLesson={handleSelectLesson}
      />

      {/* MAIN CONTENT */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* ЛІВА ЧАСТИНА: Теорія */}
        <div className="w-[40%] flex flex-col border-r transition-colors duration-300
            bg-gray-50 border-gray-200 
            dark:bg-[#0d1117] dark:border-gray-800"
        >
          {/* Хедер уроку */}
          <div className="p-6 border-b flex justify-between items-start transition-colors duration-300
             border-gray-200 dark:border-gray-800"
          >
             <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                {localizedLessonTitle}
             </h1>
             {!user && (
                 <Link to="/login" className="text-xs px-2 py-1 rounded flex items-center gap-1 border transition
                    bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100
                    dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800 dark:hover:bg-blue-900/50"
                 >
                    <LogIn size={12}/> {t('loginToSave')}
                 </Link>
             )}
          </div>

          {/* Контент з Markdown */}
          <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
             <div className="prose prose-lg max-w-none transition-colors duration-300 prose-slate dark:prose-invert">
               <ReactMarkdown
                 components={{
                   // Стилізація блоків коду в теорії
                   code({node, inline, className, children, ...props}: any) {
                     return !inline ? (
                       <div className="bg-gray-800 text-gray-100 p-4 rounded-lg my-4 font-mono text-sm overflow-x-auto shadow-md border border-gray-700">
                         {children}
                       </div>
                     ) : (
                       <code className="bg-gray-200 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono text-pink-600 dark:text-pink-400 font-bold" {...props}>
                         {children}
                       </code>
                     )
                   }
                 }}
               >
                 {localizedLessonContent}
               </ReactMarkdown>
             </div>
          </div>

          {/* Навігація */}
          <div className="p-4 border-t flex justify-between transition-colors duration-300
             border-gray-200 bg-gray-100
             dark:border-gray-800 dark:bg-[#0d1117]"
          >
             <button 
                disabled={activeLessonIndex === 0}
                onClick={() => handleSelectLesson(activeLessonIndex - 1)}
                className="text-gray-500 hover:text-gray-900 dark:hover:text-white disabled:opacity-30 transition font-medium"
             >
                &larr; {t('back')}
             </button>
             <button 
                 disabled={activeLessonIndex === course.lessons.length - 1}
                 onClick={() => handleSelectLesson(activeLessonIndex + 1)}
                 className="text-gray-500 hover:text-gray-900 dark:hover:text-white disabled:opacity-30 transition font-medium"
             >
                {t('forward')} &rarr;
             </button>
          </div>
        </div>

        {/* ПРАВА ЧАСТИНА: Редактор */}
        <div className="w-[60%] flex flex-col transition-colors duration-300
           bg-white dark:bg-[#1e1e1e]"
        >
          <div className="flex-1 relative">
            <Editor
              height="100%"
              defaultLanguage={currentLanguage}
              language={currentLanguage}
              theme={theme === 'dark' ? "vs-dark" : "light"} 
              value={code}
              onChange={(value) => setCode(value || "")}
              options={{ 
                  minimap: { enabled: false }, 
                  fontSize: 15, 
                  padding: { top: 20 }, 
                  fontFamily: "'Fira Code', monospace",
                  scrollBeyondLastLine: false,
                  wordWrap: "on"
              }}
            />
          </div>
          
          {/* Консоль */}
          <div className="h-[35%] flex flex-col border-t transition-colors duration-300
             border-gray-200 bg-white
             dark:border-gray-700 dark:bg-[#0d1117]"
          >
              <div className="px-4 py-3 flex justify-between items-center border-b transition-colors duration-300
                 bg-gray-100 border-gray-200
                 dark:bg-[#21262d] dark:border-gray-700"
              >
                  <div className="flex items-center gap-2 text-sm font-semibold text-gray-500 dark:text-gray-400">
                      <Terminal size={16} /> {t('console')}
                  </div>
                  <div className="flex gap-3">
                      <button onClick={handleRunCode} disabled={isLoading} className="flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-bold border transition
                         bg-white text-gray-700 border-gray-300 hover:bg-gray-50
                         dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600 dark:hover:bg-gray-600"
                      >
                          {isLoading ? <Loader2 size={16} className="animate-spin"/> : <Play size={16} />} {t('run')}
                      </button>
                      <button onClick={handleCheckCode} disabled={isLoading} className="flex items-center gap-2 px-5 py-1.5 rounded-md text-sm font-bold shadow-lg transition
                         bg-green-600 text-white hover:bg-green-700 shadow-green-500/20
                         dark:bg-green-600 dark:hover:bg-green-700 dark:shadow-green-900/20"
                      >
                          {isLoading ? <Loader2 size={16} className="animate-spin"/> : <CheckCircle size={16} />} {t('submit')}
                      </button>
                  </div>
              </div>

              <div className="flex-1 p-4 font-mono text-sm overflow-auto transition-colors duration-300
                 bg-gray-50 text-gray-800
                 dark:bg-[#0d1117] dark:text-gray-300"
              >
                  {output && (
                      <div className={`p-3 rounded-md border ${
                        isSuccess 
                            ? 'bg-green-100 border-green-200 text-green-700 dark:bg-green-900/20 dark:border-green-800 dark:text-green-400' 
                        : isError 
                            ? 'bg-red-100 border-red-200 text-red-700 dark:bg-red-900/20 dark:border-red-800 dark:text-red-400' 
                        : 'text-gray-700 dark:text-gray-300'
                      }`}>
                          {isSuccess && <CheckCircle size={16} className="inline mr-2 mb-0.5"/>}
                          {isError && <AlertCircle size={16} className="inline mr-2 mb-0.5"/>}
                          <span className="whitespace-pre-wrap">{output}</span>
                      </div>
                  )}
                  {isSuccess && activeLessonIndex < course.lessons.length - 1 && (
                      <div className="mt-4">
                          <button onClick={() => handleSelectLesson(activeLessonIndex + 1)} className="hover:underline flex items-center gap-1 font-bold
                             text-blue-600 dark:text-blue-400"
                          >
                              {t('nextLesson')} <ArrowRight size={16}/>
                          </button>
                      </div>
                  )}
              </div>
          </div>
        </div>

      </div>
    </div>
  );
}