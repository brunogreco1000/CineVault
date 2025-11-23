// src/user-activity/user-activity.controller.ts
import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  UseGuards,
  Query,
} from "@nestjs/common";
import { UserActivityService } from "./user-activity.service";
import { AddWatchedDto } from "./dto/add-watched.dto";
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import type { Request } from "express";

@UseGuards(JwtAuthGuard)
@Controller("activity")
export class UserActivityController {
  constructor(private svc: UserActivityService) {}

  @Post("watched")
  async addWatched(@Req() req: Request, @Body() dto: AddWatchedDto) {
    const userId = (req as any).user?.id;
    return this.svc.addWatched(userId, dto);
  }

  @Get("watched")
  async getWatched(@Req() req: Request) {
    const userId = (req as any).user?.id;
    return this.svc.getWatched(userId);
  }

  @Get("recent")
  async getRecent(@Req() req: Request, @Query("limit") limit?: string) {
    const userId = (req as any).user?.id;
    const take = limit ? parseInt(limit, 10) : 5;
    return this.svc.getRecent(userId, take);
  }

  @Get("stats")
  async getStats(@Req() req: Request) {
    const userId = (req as any).user?.id;
    return this.svc.getStats(userId);
  }
}
