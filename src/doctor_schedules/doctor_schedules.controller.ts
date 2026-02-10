import { Body, Controller, Post } from '@nestjs/common';
import { CreateDoctorScheduleDto } from './dto/create-doctor-schedule';
import { DoctorSchedulesService } from './doctor_schedules.service';

@Controller('doctor-schedules')
export class DoctorSchedulesController {
    constructor(private readonly doctorScheduleService: DoctorSchedulesService) {

    }
    @Post()
    async create(@Body() createDoctorScheduleDto: CreateDoctorScheduleDto) {
        return this.doctorScheduleService.create(createDoctorScheduleDto)
    }
}
