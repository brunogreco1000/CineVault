// src/favorites/favorites.controller.ts
import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  UseGuards,
} from "@nestjs/common";
import { FavoritesService } from "./favorites.service";
import { ToggleFavoriteDto } from "./dto/toggle-favorite.dto";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import type { Request } from "express";

@UseGuards(JwtAuthGuard)
@Controller("favorites")
export class FavoritesController {
  constructor(private svc: FavoritesService) {}

  @Post("toggle")
  async toggle(@Req() req: Request, @Body() dto: ToggleFavoriteDto) {
    const userId = (req as any).user?.id;
    return this.svc.toggleFavorite(userId, dto.movieId);
  }

  @Get()
  async list(@Req() req: Request) {
    const userId = (req as any).user?.id;
    return this.svc.getFavorites(userId);
  }
}
