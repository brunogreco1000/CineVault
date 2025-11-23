// src/favorites/dto/toggle-favorite.dto.ts
import { IsInt } from "class-validator";

export class ToggleFavoriteDto {
  @IsInt()
  movieId!: number;
}
