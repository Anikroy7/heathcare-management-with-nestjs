// src/patients/dto/create-patient.dto.ts
import {
  IsDate,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Gender } from '../schemas/patient.schema'; // adjust path if needed
import { Type } from 'class-transformer';

export class CreatePatientDto {
  @IsString()
  @IsNotEmpty({ message: 'Full name is required' })
  @MaxLength(100, { message: 'Full name cannot exceed 100 characters' })
  name: string;

  @IsDate({ message: 'Invalid date format' })
  @Type(() => Date)                    // ← important: converts string → Date
  @IsNotEmpty({ message: 'Date of birth is required' })
  date_of_birth: Date;

  @IsEnum(Gender, { message: `Gender must be one of: ${Object.values(Gender).join(', ')}` })
  @IsNotEmpty({ message: 'Gender is required' })
  gender: Gender;

  @IsEmail({}, { message: 'Invalid email format' })
  @IsNotEmpty({ message: 'Email is required' })
  @MaxLength(120)
  email: string;

  @IsString()
  @IsNotEmpty({ message: 'Phone number is required' })
  @MinLength(9, { message: 'Phone number is too short' })
  @MaxLength(15, { message: 'Phone number is too long' })
  phone: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  password: string;

}