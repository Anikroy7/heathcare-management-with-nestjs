import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Appointment } from './schemas/appointment.schema';
import { Model } from 'mongoose';
import { CreateAppointmentDto } from './dto/create-appointment';
import { Patient } from 'src/patients/schemas/patient.schema';
import { Doctor } from 'src/doctors/schemas/doctor.schema';
import { ScheduleSlot } from 'src/schedule_slots/schemas/schedule_slots.schema';
import { DoctorSchedule } from 'src/doctor_schedules/schemas/doctor_schedule.schema';

@Injectable()
export class AppointmentsService {
    constructor(
        @InjectModel(Appointment.name) private readonly appointment: Model<Appointment>,
        @InjectModel(Patient.name) private readonly patient: Model<Patient>,
        @InjectModel(Doctor.name) private readonly doctor: Model<Doctor>,
        @InjectModel(DoctorSchedule.name) private readonly doctorSchedule: Model<DoctorSchedule>,
        @InjectModel(ScheduleSlot.name) private readonly scheduleSlot: Model<ScheduleSlot>
    ) { }

    async create(createAppointmentDto: CreateAppointmentDto, userId: string): Promise<Appointment> {

        const patient = await this.patient.findOne({ user: userId });
        if (!patient) {
            throw new HttpException('Patient profile not found', HttpStatus.NOT_FOUND);
        }

        const doctor = await this.doctor.findById(createAppointmentDto.doctor);
        if (!doctor) {
            throw new HttpException('Doctor not found', HttpStatus.NOT_FOUND);
        }

        const appointmentData = {
            ...createAppointmentDto,
            patient: patient._id,
        };

        await this.scheduleSlot.findByIdAndUpdate(
            createAppointmentDto?.scheduleSlot,
            { status: 'booked' });

        const newAppointmentDto = new this.appointment(appointmentData);
        return await newAppointmentDto.save();
    }

    async findAppointmentsByPatientId(userId: string) {
        const patient = await this.patient.findOne({
            user: userId
        });
        return await this.appointment.find({ patient: patient?._id })
            .populate({
                path: 'doctor',
                populate: {
                    path: 'user',
                    model: 'User',
                    select: 'name email phone'
                }
            })
            .populate('patient')
            .populate({
                path: 'schedule',
                model: 'DoctorSchedule'
            })
            .populate({
                path: 'scheduleSlot',
                model: "ScheduleSlot"
            })
            .lean()
            .exec();
    }

    async allAppointmentsForDoctorSchedule(scheduleId: string) {
        const schedule = await this.appointment.findOne({
            schedule: scheduleId
        })
            .populate({
                path: 'doctor',
                model: "Doctor"
            })
            .populate({
                path: 'patient',
                populate: {
                    path: 'user',
                    model: 'User',
                    select: 'name email phone'
                }
            })
            .populate({
                path: 'schedule',
                model: 'DoctorSchedule'
            })
            .populate({
                path: 'scheduleSlot',
                model: 'ScheduleSlot'
            }).lean().exec()


        return schedule;
    }


}
