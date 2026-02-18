// src/prescriptions/dto/create-prescription.dto.ts
import {
  IsDate,
  IsMongoId,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePrescriptionDto {
  @IsMongoId({ message: 'Invalid appointment ID' })
  @IsNotEmpty({ message: 'Appointment ID is required' })
  appointment: string;

  @IsMongoId({ message: 'Invalid patient ID' })
  @IsNotEmpty({ message: 'Patient ID is required' })
  patient: string;

  @IsMongoId({ message: 'Invalid doctor ID' })
  @IsNotEmpty({ message: 'Doctor ID is required' })
  doctor: string;

  @IsString()
  @IsNotEmpty({ message: 'Prescription description is required' })
  @MinLength(10, { message: 'Description should be at least 10 characters' })
  @MaxLength(3000, { message: 'Description is too long (max 3000 characters)' })
  description: string;

  @IsDate({ message: 'Invalid follow-up date format' })
  @Type(() => Date)
  @IsOptional({ message: 'Follow-up date is optional' })
  followUpDate?: Date | null;
}