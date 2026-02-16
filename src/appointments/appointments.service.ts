import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Appointment } from './schemas/appointment.schema';
import { Model } from 'mongoose';
import { CreateAppointmentDto } from './dto/create-appointment';
import { Patient } from 'src/patients/schemas/patient.schema';
import { Doctor } from 'src/doctors/schemas/doctor.schema';

@Injectable()
export class AppointmentsService {
    constructor(
        @InjectModel(Appointment.name) private readonly appointment: Model<Appointment>,
        @InjectModel(Patient.name) private readonly patient: Model<Patient>,
        @InjectModel(Doctor.name) private readonly doctor: Model<Doctor>,
    ) { }

    async create(createAppointmentDto: CreateAppointmentDto): Promise<Appointment> {

        const patient = await this.patient.findById(createAppointmentDto.patient)
        if (!patient) {
            throw new HttpException('patient not found', HttpStatus.NOT_FOUND);
        }
        const doctor = await this.doctor.findById(createAppointmentDto.doctor)
        if (!doctor) {
            throw new HttpException('doctors not found', HttpStatus.NOT_FOUND);
        }
        const newAppointmentDto = new this.appointment(createAppointmentDto);
        return await newAppointmentDto.save();
    }

}
