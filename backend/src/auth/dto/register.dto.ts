// src/auth/dto/register.dto.ts
import { IsString, IsEmail, Matches, MinLength } from 'class-validator';

export class RegisterDto {
  @IsString()
  @Matches(/^[A-Za-z0-9]{3,20}$/, {
    message: 'Username debe tener 3-20 caracteres y solo letras o números',
  })
  username: string;

  @IsEmail({}, { message: 'Email inválido' })
  email: string;

  @IsString()
  @MinLength(6, { message: 'Password debe tener al menos 6 caracteres' })
  @Matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/, {
    message: 'Password debe contener al menos una letra y un número',
  })
  password: string;
}





