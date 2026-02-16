// src/schedule-slots/dto/create-schedule-slot.dto.ts
import {
  IsString,
  IsNotEmpty,
  IsMongoId,
  IsInt,
  Min,
  Max,
  Matches,
  IsEnum,
  ValidateIf,
} from 'class-validator';
import { ScheduleSlotStatus } from '../schemas/schedule_slots.schema';
// adjust path if needed

export class CreateScheduleSlotDto {
  @IsMongoId({ message: 'Invalid schedule ID format' })
  @IsNotEmpty({ message: 'Schedule reference is required' })
  schedule: string;


  @IsString()
  @IsNotEmpty({ message: 'Start time is required' })
  @Matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, {
    message: 'Start time must be in 24-hour format (HH:mm)',
  })
  startTime: string;

  @IsString()
  @IsNotEmpty({ message: 'Duration is required' })
  @IsInt({ message: 'Duration must be a number (minutes)' })
  @Min(1, { message: 'Duration must be at least 1 minute' })
  @Max(60, { message: 'Duration cannot exceed 60 minutes' })
  duration_minutes: number;

  @IsEnum(ScheduleSlotStatus, {
    message: `Status must be one of: ${Object.values(ScheduleSlotStatus).join(', ')}`,
  })
  @ValidateIf((o) => o.status !== undefined)
  status?: ScheduleSlotStatus;
}