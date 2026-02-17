import { Body, Controller, Get, HttpStatus, Param, Post, Query, Req, Res, UseGuards } from '@nestjs/common';
import type { Response } from 'express';

import { CreateDoctorScheduleDto } from './dto/create-doctor-schedule';
import { DoctorSchedulesService } from './doctor_schedules.service';
import { JwtAuthGuard } from 'src/common/guard/jwt-auth.guard';
import { Roles } from 'src/common/decorator/roles.decorator';
import { UserRole } from 'src/users/schemas/user.schema';

@Controller('doctor-schedules')
export class DoctorSchedulesController {
    constructor(private readonly doctorScheduleService: DoctorSchedulesService) {

    }
    @Post()
    @UseGuards(JwtAuthGuard)
    @Roles(UserRole.DOCTOR)
    async create(@Body() createDoctorScheduleDto: CreateDoctorScheduleDto, @Req() req) {
        const userId = req.user.userId;
        return this.doctorScheduleService.create(createDoctorScheduleDto, userId)
    }

    @Get("available-slots/:doctorId")
    async findAvailableSlotsByDoctorId(@Res() res: Response, @Param("doctorId") doctorId: string, @Query('date') date: string) {
        const convertedDate = new Date(date)
        const response = await this.doctorScheduleService.findAvailableSlotsByDoctorId(doctorId, { date: convertedDate })
        res.status(HttpStatus.OK).json(response);

    }

    @Get('/my-schedules')
    @UseGuards(JwtAuthGuard)
    @Roles(UserRole.DOCTOR)
    async getMySchedules(@Req() req) {
        const userId = req.user.userId;
        return this.doctorScheduleService.getMySchedules(userId)
    }


}
