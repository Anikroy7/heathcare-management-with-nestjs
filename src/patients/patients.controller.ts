import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreatePatientDto } from './dto/create-patient.dto';
import { PatientsService } from './patients.service';

@Controller('patients')
export class PatientsController {
    constructor(private readonly patientService: PatientsService) { }

    @Post()
    async create(@Body() createPatientDto: CreatePatientDto) {
        return this.patientService.create(createPatientDto)
    }

    @Get()
    findAll() {
        return this.patientService.findAll()
    }

}
