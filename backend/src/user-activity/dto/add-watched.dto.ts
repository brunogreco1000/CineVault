// src/user-activity/dto/add-watched.dto.ts
import { IsInt, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class AddWatchedDto {
  @IsInt()
  movieId!: number;

  @IsOptional()
  @IsString()
  note?: string;
}
