import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import LessonPage from './pages/LessonPage';
import CourseInfoPage from './pages/CourseInfoPage';
import { useEffect } from 'react';
import { useAuthStore } from './store/useAuthStore';
import ProfilePage from './pages/ProfilePage';
import MyCoursesPage from './pages/MyCoursesPage';
import LeaderboardPage from './pages/LeaderboardPage';
import api from './api/axios'; 

function App() {
  // <--- 2. Дістаємо token та updateUser зі стору
  const { theme, token, updateUser } = useAuthStore();

  // Логіка теми (без змін)
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // <--- 3. НОВА ЛОГІКА: Синхронізація юзера при завантаженні
  useEffect(() => {
    // Якщо ми залогінені (є токен), оновлюємо дані профілю
    if (token) {
      api.get('/users/me')
        .then((res) => {
          // Сервер повернув свіжого юзера з аватаркою -> оновлюємо Zustand
          updateUser(res.data);
        })
        .catch((err) => {
          console.error("Не вдалося оновити дані користувача", err);
        });
    }
  }, [token, updateUser]);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/course/:slug" element={<CourseInfoPage />} />
      <Route path="/course/:slug/learn" element={<LessonPage />} />
      <Route path="/my-courses" element={<MyCoursesPage />} />
      <Route path="/leaderboard" element={<LeaderboardPage />} />
    </Routes>
  );
}

export default App;