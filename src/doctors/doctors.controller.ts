import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { DoctorsService } from './doctors.service';
import { UserRole } from 'src/users/schemas/user.schema';
import { Roles } from 'src/common/decorator/roles.decorator';

@Controller('doctors')
export class DoctorsController {
    constructor(private readonly doctorService: DoctorsService) { }

    @Post()
    async create(@Body() createDoctorDto: CreateDoctorDto) {
        return this.doctorService.create(createDoctorDto)
    }

    @Get()
    @Roles(UserRole.PATIENT)
    async getAllDoctors() {
        return this.doctorService.getAllDoctors();
    }
}
