import { CheckCircle, PlayCircle, ArrowLeft } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useAuthStore } from '../store/useAuthStore';
import { getLocalized } from '../utils/localize';
import { Link } from 'react-router-dom';

interface Lesson {
  id: number;
  title: string;
  titleEn?: string;
}

interface SidebarProps {
  courseSlug: string; 
  courseTitle: string;
  lessons: Lesson[];
  activeLessonId: number;
  completedLessonIds: number[];
  onSelectLesson: (index: number) => void;
}

export default function Sidebar({ 
  courseSlug,
  courseTitle, 
  lessons, 
  activeLessonId, 
  completedLessonIds, 
  onSelectLesson 
}: SidebarProps) {
  const { t } = useTranslation();
  const { language } = useAuthStore(); 

  return (
    <div className="w-64 border-r h-screen flex flex-col flex-shrink-0 transition-colors duration-300
      bg-gray-50 border-gray-200 
      dark:bg-[#161b22] dark:border-gray-800"
    >
      {/* HEADER + BACK BUTTON */}
      <div className="p-4 border-b transition-colors duration-300
         border-gray-200 dark:border-gray-800"
      >
        {/* Кнопка виходу з режиму завдання */}
        <Link 
            to={`/course/${courseSlug}`} 
            className="flex items-center gap-2 text-sm font-medium mb-4 transition
               text-gray-500 hover:text-blue-600 
               dark:text-gray-400 dark:hover:text-blue-400"
        >
            <ArrowLeft size={16} /> {language === 'en' ? 'Back to Course' : 'До курсу'}
        </Link>

        <h2 className="text-xs font-bold uppercase tracking-wider mb-1
           text-gray-500 dark:text-gray-400"
        >
          {t('course')}
        </h2>
        <h3 className="font-bold truncate
           text-gray-900 dark:text-white" 
           title={courseTitle}
        >
          {courseTitle}
        </h3>
      </div>

      {/* LESSON LIST */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {lessons.map((lesson, index) => {
          const isActive = lesson.id === activeLessonId;
          const isCompleted = completedLessonIds.includes(lesson.id);
          
          // Локалізуємо назву уроку в списку
          const lessonTitle = getLocalized(lesson, language, 'title');

          return (
            <div
              key={lesson.id}
              onClick={() => onSelectLesson(index)}
              className={`
                px-4 py-3 cursor-pointer border-l-2 transition-colors flex items-center gap-3 text-sm
                ${isActive 
                  ? 'bg-white border-blue-500 text-gray-900 dark:bg-[#1f2937] dark:text-white' 
                  : 'border-transparent text-gray-600 hover:bg-gray-200 dark:text-gray-400 dark:hover:bg-[#1c2128] dark:hover:text-gray-200'}
              `}
            >
              <div className="flex-shrink-0">
                {isCompleted ? (
                  <CheckCircle size={18} className="text-green-500" />
                ) : isActive ? (
                  <PlayCircle size={18} className="text-blue-500" />
                ) : (
                  <div className="w-[18px] h-[18px] rounded-full border 
                    border-gray-400 dark:border-gray-600" 
                  />
                )}
              </div>
              <span className="truncate">{index + 1}. {lessonTitle}</span>
            </div>
          );
        })}
      </div>

      <div className="p-4 border-t text-xs text-center transition-colors duration-300
         border-gray-200 text-gray-500 
         dark:border-gray-800 dark:text-gray-500"
      >
        {completedLessonIds.length} / {lessons.length} {t('completed')}
      </div>
    </div>
  );
}