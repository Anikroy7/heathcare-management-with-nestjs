// src/doctors/dto/create-doctor.dto.ts
import {
    IsString,
    IsNotEmpty,
    MaxLength,
    MinLength,
    Matches,
    IsEmail,
} from 'class-validator';

export class CreateDoctorDto {
    @IsString()
    @IsNotEmpty({ message: 'Specialization is required' })
    @MaxLength(100)
    specialization: string;

    @IsString()
    @IsNotEmpty({ message: 'License number is required' })
    @MinLength(5)
    @MaxLength(20)
    @Matches(/^[A-Z0-9-]+$/, { message: 'Invalid license format (uppercase, numbers, hyphens)' })
    license_number: string;

    @IsString()
    @IsNotEmpty({ message: 'Address is required' })
    @MaxLength(200)
    address: string;
    
    @IsString()
    @IsNotEmpty({ message: 'Full name is required' })
    @MaxLength(100, { message: 'Full name cannot exceed 100 characters' })
    name: string;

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