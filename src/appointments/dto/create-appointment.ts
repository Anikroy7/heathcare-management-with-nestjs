import {
    IsDate,
    IsEnum,
    IsMongoId,
    IsNotEmpty,
    IsOptional,
} from 'class-validator';
import { AppointmentStatus } from '../schemas/appointment.schema';

export class CreateAppointmentDto {
    @IsMongoId({ message: 'Invalid patient ID' })
    @IsOptional()
    patient?: string;

    @IsMongoId({ message: 'Invalid doctor ID' })
    @IsNotEmpty({ message: 'Doctor ID is required' })
    doctor: string;

    @IsMongoId({ message: 'Invalid schedule ID' })
    @IsNotEmpty({ message: 'Schedule ID is required' })
    schedule: string;

    @IsMongoId({ message: 'Invalid schedule slot ID' })
    @IsNotEmpty({ message: 'Schedule Slot ID is required' })
    scheduleSlot: string;

    @IsEnum(AppointmentStatus, {
        message: `Status must be one of: ${Object.values(AppointmentStatus).join(', ')}`,
    })
    @IsOptional()
    status?: AppointmentStatus;
}