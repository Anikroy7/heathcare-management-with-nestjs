import {
  IsString,
  IsNotEmpty,
  IsInt,
  Min,
  Max,
  Matches,
  IsMongoId,
  IsBoolean,
  IsDateString,
  ValidateIf,
} from 'class-validator';

export class CreateDoctorScheduleDto {
  @IsMongoId({ message: 'Invalid doctor ID format' })
  @IsNotEmpty({ message: 'Doctor is required' })
  doctor: string;

  @IsString()
  @IsNotEmpty({ message: 'Start time is required' })
  @Matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, {
    message: 'Start time must be in 24-hour format (HH:mm)',
  })
  startTime: string;

  @IsInt({ message: 'Total slot must be a number' })

  totalSlot: number;

  @IsInt({ message: 'Slot duration must be a number' })
  @Min(15, { message: 'Slot duration must be at least 15 minutes' })
  @Max(60, { message: 'Slot duration cannot exceed 60 minutes' })
  @IsNotEmpty({ message: 'Slot duration is required' })
  slot_duration_minutes: number;

  @IsBoolean({ message: 'isActive must be a boolean value' })
  @ValidateIf((o) => o.isActive !== undefined)
  isActive?: boolean;

  @IsDateString({}, { message: 'Invalid date format (use ISO format: YYYY-MM-DD)' })
  @IsNotEmpty({ message: 'Date is required' })
  date: string;
}