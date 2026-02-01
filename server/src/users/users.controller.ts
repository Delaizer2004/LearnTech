import { Controller, Get, Patch, UseGuards, Body, UseInterceptors, UploadedFile, BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '@nestjs/passport';
import { User } from '../auth/user.decorator';
import { PrismaService } from '../prisma/prisma.service';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('users')
export class UsersController {
  constructor(private prisma: PrismaService) {}

  // Отримати профіль
  @UseGuards(AuthGuard('jwt'))
  @Get('me')
  getProfile(@User() user: any) {
    return this.prisma.user.findUnique({ where: { id: user.id } });
  }

  // Оновити текстові дані (ім'я, email)
  @UseGuards(AuthGuard('jwt'))
  @Patch('me')
  async updateProfile(@User() user: any, @Body() body: { name?: string; email?: string }) {
    return this.prisma.user.update({
      where: { id: user.id },
      data: { name: body.name, email: body.email },
    });
  }

  // Завантажити аватарку
  @UseGuards(AuthGuard('jwt'))
  @Patch('avatar')
  @UseInterceptors(FileInterceptor('file', {
    storage: diskStorage({
      destination: './uploads', // Папка для збереження
      filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        const ext = extname(file.originalname);
        cb(null, `avatar-${uniqueSuffix}${ext}`);
      },
    }),
    limits: { fileSize: 5 * 1024 * 1024 }, 
  }))
  async uploadAvatar(@User() user: any, @UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('Файл не завантажено');

    const avatarUrl = `/uploads/${file.filename}`;

    return this.prisma.user.update({
      where: { id: user.id },
      data: { avatar: avatarUrl },
    });
  }
}