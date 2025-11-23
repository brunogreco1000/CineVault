// src/user-activity/user-activity.service.ts
import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { AddWatchedDto } from "./dto/add-watched.dto";

@Injectable()
export class UserActivityService {
  constructor(private prisma: PrismaService) {}

  async addWatched(userId: number, dto: AddWatchedDto) {
    // Upsert: si ya existe la relación, actualizamos watchedAt; si no, creamos.
    const existing = await this.prisma.watchedMovie.findUnique({
      where: { userId_movieId: { userId, movieId: dto.movieId } },
    });

    if (existing) {
      const updated = await this.prisma.watchedMovie.update({
        where: { id: existing.id },
        data: { watchedAt: new Date(), note: dto.note ?? existing.note },
      });
      return updated;
    }

    return this.prisma.watchedMovie.create({
      data: {
        user: { connect: { id: userId } },
        movie: { connect: { id: dto.movieId } },
        watchedAt: new Date(),
        note: dto.note,
      },
    });
  }

  async getWatched(userId: number) {
    return this.prisma.watchedMovie.findMany({
      where: { userId },
      orderBy: { watchedAt: "desc" },
      include: { movie: true },
    });
  }

  async getRecent(userId: number, limit = 5) {
    return this.prisma.watchedMovie.findMany({
      where: { userId },
      orderBy: { watchedAt: "desc" },
      take: limit,
      include: { movie: true },
    });
  }

  async getStats(userId: number) {
    const total = await this.prisma.watchedMovie.count({ where: { userId } });

    const last = await this.prisma.watchedMovie.findFirst({
      where: { userId },
      orderBy: { watchedAt: "desc" },
      include: { movie: true },
    });

    // favorite genres: group by movie.genre and count
    const raw = await this.prisma.$queryRaw<
      Array<{ genre: string; count: number }>
    >`SELECT "Movie"."genre" as genre, COUNT(*) as count
      FROM "WatchedMovie"
      JOIN "Movie" ON "WatchedMovie"."movieId" = "Movie"."id"
      WHERE "WatchedMovie"."userId" = ${userId}
      GROUP BY "Movie"."genre"
      ORDER BY COUNT(*) DESC
      LIMIT 3;`;

    const favoriteGenres = raw.map((r) => r.genre);

    return {
      totalWatched: total,
      lastWatched: last ? last.watchedAt : null,
      lastWatchedMovie: last?.movie ?? null,
      favoriteGenres,
    };
  }
}
