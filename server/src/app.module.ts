import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config'; 
import { AuthModule } from './auth/auth.module';
import { CoursesModule } from './courses/courses.module';
import { PrismaService } from './prisma/prisma.service';
import { ExecutorModule } from './executor/executor.module';
import { UserProgressModule } from './user-progress/user-progress.module';
import { UsersModule } from './users/users.module';
import { ServeStaticModule } from '@nestjs/serve-static'; 
import { join } from 'path';

@Module({
  imports: [
    // 2. Налаштування ConfigModule
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'uploads'), 
      serveRoot: '/uploads',
    }),
    
    AuthModule,
    CoursesModule,
    ExecutorModule,
    UserProgressModule,
    UsersModule,
  ],
  controllers: [],
  providers: [PrismaService],
})
export class AppModule {}