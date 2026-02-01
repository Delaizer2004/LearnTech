import { Controller, Post, Body, Get, UseGuards, Request } from '@nestjs/common';
import { UserProgressService } from './user-progress.service';
import { AuthGuard } from '@nestjs/passport'; 
import { User } from '../auth/user.decorator'; 

@Controller('progress')
export class UserProgressController {
  constructor(private readonly userProgressService: UserProgressService) {}

  @UseGuards(AuthGuard('jwt')) 
  @Post('complete')
  completeLesson(
    @User() user: any, 
    @Body('lessonId') lessonId: number,
  ) {
    return this.userProgressService.markAsCompleted(user.id, lessonId);
  }
  
  @Get(':userId')
  getUserProgress(@Request() req) {
      return this.userProgressService.getUserProgress(+req.params.userId);
  }
}