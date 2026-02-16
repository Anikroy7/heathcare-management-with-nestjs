import { Body, Controller, Post } from '@nestjs/common';
import { CreateAppointmentDto } from './dto/create-appointment';
import { AppointmentsService } from './appointments.service';
import { Roles } from 'src/common/decorator/roles.decorator';
import { UserRole } from 'src/users/schemas/user.schema';

@Controller('appointments')
export class AppointmentsController {
    constructor(private readonly appointmentService: AppointmentsService) { }

    @Post()
    @Roles(UserRole.PATIENT)
    async create(@Body() createAppointmentDto: CreateAppointmentDto) {
        return this.appointmentService.create(createAppointmentDto);
    }
}
