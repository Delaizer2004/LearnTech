import { Controller, Get, Post, Body, Param, UseGuards, Request } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('courses')
export class CoursesController {
  constructor(
    private readonly coursesService: CoursesService
  ) {}

  @Get()
  findAll() {
    return this.coursesService.findAll();
  }

  // Цей метод повинен бути ВИЩЕ, ніж :slug
  @Get('leaderboard')
  async getLeaderboard() {
    return this.coursesService.getLeaderboards();
  }

  // Цей метод теж повинен бути ВИЩЕ, ніж :slug
  @UseGuards(AuthGuard('jwt'))
  @Get('my') 
  async getUserCourses(@Request() req) {
    return this.coursesService.findUserCourses(req.user.id);
  }

  @Get(':slug')
  findOne(@Param('slug') slug: string) {
    return this.coursesService.findOne(slug);
  }

  // Перевірка завдання
  @Post(':lessonId/check')
  async checkLesson(
    @Param('lessonId') lessonId: string,
    @Body() body: { userCode: string; language?: string } // Приймаємо і код, і мову
  ) {
    return this.coursesService.checkLesson(
        +lessonId, 
        body.userCode, 
        body.language
    );
  }
}