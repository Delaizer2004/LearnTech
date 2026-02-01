import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UserProgressService {
  constructor(private prisma: PrismaService) {}

  async markAsCompleted(userId: number, lessonId: number) {
    return this.prisma.userProgress.upsert({
      where: {
        userId_lessonId: { userId, lessonId }, 
      },
      update: {
        isCompleted: true,
        completedAt: new Date(),
      },
      create: {
        userId,
        lessonId,
        isCompleted: true,
      },
    });
  }
  
  // Отримати прогрес юзера по конкретному курсу (щоб малювати галочки в меню)
  async getUserProgress(userId: number) {
      return this.prisma.userProgress.findMany({
          where: { userId, isCompleted: true }
      });
  }
}