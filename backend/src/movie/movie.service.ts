import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';

@Injectable()
export class MovieService {
  constructor(private prisma: PrismaService) {}

  async findAll(filters: { country?: string; genre?: string; search?: string }) {
    const { country, genre, search } = filters;
    const where: any = {};

    if (country) where.country = { contains: country, mode: 'insensitive' };
    if (genre) where.genre = { contains: genre, mode: 'insensitive' };
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    // 🔥 Devuelve directamente el array de películas
    return await this.prisma.movie.findMany({
      where,
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    return await this.prisma.movie.findUnique({ where: { id } });
  }

  async create(dto: CreateMovieDto) {
    return await this.prisma.movie.create({ data: dto });
  }

  async update(id: number, dto: UpdateMovieDto) {
    return await this.prisma.movie.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    return await this.prisma.movie.delete({ where: { id } });
  }
}










