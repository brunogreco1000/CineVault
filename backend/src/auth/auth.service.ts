// src/auth/auth.service.ts
import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { Response } from 'express';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const { username, email, password } = dto;

    const existing = await this.prisma.user.findFirst({
      where: { OR: [{ username }, { email }] },
    });
    if (existing) throw new BadRequestException('Username o email ya existe');

    const hash = await bcrypt.hash(password, 10);

    await this.prisma.user.create({
      data: { username, email, password: hash },
    });

    return { message: `Usuario ${username} registrado correctamente` };
  }

  async login(dto: LoginDto, res: Response) {
    const { usernameOrEmail, password } = dto;

    const user = await this.prisma.user.findFirst({
      where: { OR: [{ username: usernameOrEmail }, { email: usernameOrEmail }] },
    });

    if (!user) throw new NotFoundException('Usuario no encontrado');

    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new BadRequestException('Contraseña incorrecta');

    const payload = { sub: user.id, username: user.username };
    const token = this.jwtService.sign(payload);

    // 🔥 Cookie segura compatible con Next.js 16
    res.cookie("jwt", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 3600000,
      path: "/",
    });

    return {
      message: "Login exitoso",
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
    };
  }

  async getMe(userId: number) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('Usuario no encontrado');

    return {
      id: user.id,
      username: user.username,
      email: user.email,
    };
  }
}
