// src/favorites/favorites.service.ts
import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class FavoritesService {
  constructor(private prisma: PrismaService) {}

  async toggleFavorite(userId: number, movieId: number) {
    const exists = await this.prisma.favorite.findUnique({
      where: { userId_movieId: { userId, movieId } },
    });

    if (exists) {
      await this.prisma.favorite.delete({ where: { id: exists.id } });
      return { removed: true };
    }

    const created = await this.prisma.favorite.create({
      data: {
        user: { connect: { id: userId } },
        movie: { connect: { id: movieId } },
      },
    });

    return { added: true, favorite: created };
  }

  async getFavorites(userId: number) {
    return this.prisma.favorite.findMany({
      where: { userId },
      include: { movie: true },
      orderBy: { id: "desc" },
    });
  }
}
