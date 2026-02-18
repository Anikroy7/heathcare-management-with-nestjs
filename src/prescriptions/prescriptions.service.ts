import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Prescription } from './schemas/prescription.schema';
import { Model } from 'mongoose';
import { CreatePrescriptionDto } from './dto/create-prescription';

@Injectable()
export class PrescriptionsService {
    constructor(
        @InjectModel(Prescription.name) private readonly prescription: Model<Prescription>,
    ) { }

    async create(createPrescriptionDto: CreatePrescriptionDto): Promise<Prescription> {
        console.log({createPrescriptionDto})
        const newPrescriptionDto = new this.prescription(createPrescriptionDto);

        return await newPrescriptionDto.save();
    }

    async getPrescriptionForAppointmentId(appointmentId:string){
        const prescription= await this.prescription.findOne({
            appointment: appointmentId
        })
        return prescription
    }

}
