// src/users/dto/create-user.dto.ts
import { IsString, IsEmail, MinLength, IsInt, IsOptional, Min } from 'class-validator';

export class CreateUserDto {
  @IsString()
  username: string;

  @IsEmail()
  email: string;

  @IsInt()
  @Min(0)
  @IsOptional()
  age?: number;

  @IsString()
  @MinLength(6)
  password: string; // include password for registration
}
