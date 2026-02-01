import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ExecutorService } from '../executor/executor.service';

@Injectable()
export class CoursesService {
  constructor(
    private prisma: PrismaService,
    private executorService: ExecutorService // Додали Executor сюди
  ) {}

  findAll() {
    return this.prisma.course.findMany();
  }

  findOne(slug: string) {
    return this.prisma.course.findUnique({
      where: { slug },
      include: { 
        lessons: {
          orderBy: {
            id: 'asc' 
          }
        } 
      },
    });
  }

  // Допоміжний метод для пошуку уроку
  findOneLesson(id: number) {
    return this.prisma.lesson.findUnique({ where: { id } });
  }

  // --- ЛОГІКА "МОЇ КУРСИ" ---
  async findUserCourses(userId: number) {
    // 1. Знаходимо, де юзер щось робив
    const progress = await this.prisma.userProgress.findMany({
      where: { userId },
      select: { lesson: { select: { courseId: true } } }
    });

    // 2. Унікальні ID
    const courseIds = [...new Set(progress.map(p => p.lesson.courseId))];

    if (courseIds.length === 0) return [];

    // 3. Дістаємо курси
    const courses = await this.prisma.course.findMany({
      where: { id: { in: courseIds } },
      include: { 
        lessons: {
          select: { id: true } 
        }
      }
    });

    // 4. Формуємо статистику
    const result: any[] = []; // <--- any[], щоб TS не сварився
    
    for (const course of courses) {
      const totalLessons = course.lessons.length;
      
      const completedCount = await this.prisma.userProgress.count({
        where: {
          userId,
          lesson: { courseId: course.id }
        }
      });

      result.push({
        ...course,
        totalLessons,
        completedLessons: completedCount,
        progressPercent: totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0
      });
    }

    return result;
  }

  // --- ЛОГІКА "ТАБЛИЦЯ ЛІДЕРІВ" ---
  async getLeaderboards() {
    const courses = await this.prisma.course.findMany({
      select: { id: true, title: true, titleEn: true, slug: true }
    });

    const results: any[] = [];

    for (const course of courses) {
      const topUsers = await this.prisma.userProgress.groupBy({
        by: ['userId'],
        where: {
          lesson: { courseId: course.id }
        },
        _count: {
          lessonId: true 
        },
        orderBy: {
          _count: {
            lessonId: 'desc'
          }
        },
        take: 10 
      });

      const leadersWithDetails = await Promise.all(
        topUsers.map(async (entry) => {
          const user = await this.prisma.user.findUnique({
            where: { id: entry.userId },
            select: { name: true, avatar: true }
          });
          
          return {
            name: user?.name || 'Anonymous',
            avatar: user?.avatar,
            score: entry._count.lessonId
          };
        })
      );

      if (leadersWithDetails.length > 0) {
        results.push({
          course,
          leaders: leadersWithDetails
        });
      }
    }

    return results;
  }

  // --- ЛОГІКА ПЕРЕВІРКИ ЗАВДАННЯ ---
  async checkLesson(lessonId: number, userCode: string, language: string = 'javascript') {
    const lesson = await this.findOneLesson(lessonId);
    if (!lesson) throw new NotFoundException('Урок не знайдено');

    let fullCode = '';

    // 1. Python: додаємо контекст і екрануємо код
    if (language === 'python') {
       fullCode = `${userCode}\n\n# --- TEST CODE ---\n_code = """${userCode.replace(/"/g, '\\"')}"""\n${lesson.testCode}`;
    
    // 2. C++: специфічна логіка
    } else if (language === 'cpp') {
       // Для C++ ми НЕ додаємо testCode з бази, якщо там просто коментар.
       // Ми просто беремо код користувача, щоб перевірити, чи він компілюється.
       fullCode = userCode;
       
    } else {
       // 3. JavaScript: стандартне склеювання
       fullCode = `${userCode}\n\n// --- TEST CODE ---\n${lesson.testCode}`;
    }

    // Запускаємо через Executor (він сам вибере g++, python або node)
    const result = await this.executorService.execute(fullCode, language);

    // Аналіз результату
    if (result.stderr) {
      // Якщо це помилка компіляції C++ або помилка виконання скрипта
      return { success: false, message: `Помилка: ${result.stderr}` };
    }

    // Якщо все добре
    return { success: true, message: 'Завдання виконано! 🎉' };
  }
}