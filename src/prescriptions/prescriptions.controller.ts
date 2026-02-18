import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { PrescriptionsService } from './prescriptions.service';
import { CreatePrescriptionDto } from './dto/create-prescription';

@Controller('prescriptions')
export class PrescriptionsController {
    constructor(private readonly prescriptionService: PrescriptionsService) { }

    @Post()
    async create(@Body() createPrescriptionDto: CreatePrescriptionDto) {
        console.log(createPrescriptionDto)
        return this.prescriptionService.create(createPrescriptionDto)
    }

    @Get('/:appointmentId')
    async getPrescriptionForAppointmentId(@Param('appointmentId') appointmentId:string){
        return this.prescriptionService.getPrescriptionForAppointmentId(appointmentId)
    }


}
