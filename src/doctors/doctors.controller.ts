import { Body, Controller, Post } from '@nestjs/common';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { DoctorsService } from './doctors.service';

@Controller('doctors')
export class DoctorsController {
    constructor(private readonly doctorService: DoctorsService) { }

    @Post()
    async create(@Body() createDoctorDto: CreateDoctorDto) {
        console.log({ createDoctorDto })
        return this.doctorService.create(createDoctorDto)
    }
}
