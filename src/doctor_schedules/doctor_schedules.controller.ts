import { Body, Controller, Get, HttpStatus, Param, Post, Query, Res } from '@nestjs/common';
import type{ Response } from 'express';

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

    @Get("available-slots/:doctorId")
    async findAvailableSlotsByDoctorId(@Res() res: Response, @Param("doctorId") doctorId: string, @Query('date') date: string) {
        console.log(`${date}`, )
        const convertedDate = new Date(date)
        const response = await this.doctorScheduleService.findAvailableSlotsByDoctorId(doctorId, { date:convertedDate })
        res.status(HttpStatus.OK).json(response);

    }


}
