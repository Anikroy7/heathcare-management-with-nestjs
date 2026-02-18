import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { CreateAppointmentDto } from './dto/create-appointment';
import { AppointmentsService } from './appointments.service';
import { Roles } from 'src/common/decorator/roles.decorator';
import { UserRole } from 'src/users/schemas/user.schema';
import { JwtAuthGuard } from 'src/common/guard/jwt-auth.guard';

@Controller('appointments')
export class AppointmentsController {
    constructor(private readonly appointmentService: AppointmentsService) { }

    @Post()
    @UseGuards(JwtAuthGuard)
    @Roles(UserRole.PATIENT)
    async create(@Body() createAppointmentDto: CreateAppointmentDto, @Req() req) {
        const userId = req?.user?.userId;
        return this.appointmentService.create(createAppointmentDto, userId);
    }

    @Get('/user')
    @UseGuards(JwtAuthGuard)
    async getAppointmentsForUser(@Req() req) {
        const userId = req?.user?.userId;
        return this.appointmentService.findAppointmentsByPatientId(userId)
    }

    @Get('/:scheduleId')
    @UseGuards(JwtAuthGuard)
    @Roles(UserRole.DOCTOR)
    async allAppointmentsForDoctorSchedule(@Param('scheduleId') scheduleId: string) {
        return this.appointmentService.allAppointmentsForDoctorSchedule(scheduleId)
    }
}
