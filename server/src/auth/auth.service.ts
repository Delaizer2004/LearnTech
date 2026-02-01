import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService
  ) {}

  // 1. Логіка входу (Login)
  async login(email: string, pass: string) {
    // Шукаємо юзера
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) {
      throw new UnauthorizedException('Користувача не знайдено');
    }

    // Перевіряємо пароль
    const isMatch = await bcrypt.compare(pass, user.password);
    if (!isMatch) {
      throw new UnauthorizedException('Невірний пароль');
    }

    // Генеруємо токен
    const payload = { sub: user.id, email: user.email };
    return {
      access_token: await this.jwtService.signAsync(payload),
      user: { 
        id: user.id, 
        email: user.email, 
        name: user.name,
        avatar: user.avatar // <--- ДОДАНО: Тепер фронт знає про аватарку відразу
      }
    };
  }

  // 2. Логіка реєстрації (Register)
  async register(email: string, pass: string, name: string) {
    const existing = await this.prisma.user.findUnique({ where: { email } });
    if (existing) throw new UnauthorizedException('Email вже зайнятий');

    const hashedPassword = await bcrypt.hash(pass, 10);

    await this.prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name
      }
    });

    return this.login(email, pass); 
  }
}