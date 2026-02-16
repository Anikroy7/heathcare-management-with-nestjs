import { Body, Controller, Post } from '@nestjs/common';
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
}
