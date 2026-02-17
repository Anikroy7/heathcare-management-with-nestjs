import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { DoctorSchedule } from './schemas/doctor_schedule.schema';
import { Model, Types } from 'mongoose';
import { CreateDoctorScheduleDto } from './dto/create-doctor-schedule';
import moment from 'moment';
import { ScheduleSlot, ScheduleSlotStatus } from 'src/schedule_slots/schemas/schedule_slots.schema';
import { GetAvailableSlotsQueryOptions } from './interfaces/doctor-schedule.interface';
import { Doctor } from 'src/doctors/schemas/doctor.schema';

@Injectable()
export class DoctorSchedulesService {
    constructor(
        @InjectModel(DoctorSchedule.name) private readonly doctorScheduleModel: Model<DoctorSchedule>,
        @InjectModel(ScheduleSlot.name) private readonly scheduleSlotModel: Model<ScheduleSlot>,
        @InjectModel(Doctor.name) private readonly doctor: Model<Doctor>
    ) { }

    async create(createDoctorScheduleDto: CreateDoctorScheduleDto, userId: string): Promise<DoctorSchedule> {
        const doctor = await this.doctor.findOne({ user: userId });
        if (!doctor) {
            throw new HttpException('Doctor profile not found', HttpStatus.NOT_FOUND);
        }

        // Use the doctor ID from the logged-in user instead of from the request body
        const scheduleData = {
            ...createDoctorScheduleDto,
            doctor: doctor._id,
        };

        const newDoctorSchedule = new this.doctorScheduleModel(scheduleData)
        const savedDoctorSchedule = await newDoctorSchedule.save();

        let startIndex = 1;
        let startTime = createDoctorScheduleDto.startTime;
        const duration = createDoctorScheduleDto.slot_duration_minutes;
        let endTime = moment(startTime, 'HH:mm')
            .add(duration, 'minutes')
            .format('HH:mm');

        for (let index = startIndex; index <= createDoctorScheduleDto.totalSlot; index++) {

            console.log('schedule slot', {
                duration_minutes: createDoctorScheduleDto.slot_duration_minutes,
                startTime: startTime,
                endTime: endTime,
                schedule: savedDoctorSchedule._id,
                status: ScheduleSlotStatus.FREE
            }, startIndex, { totalSlot: createDoctorScheduleDto.totalSlot })
            const newScheduleSlot = new this.scheduleSlotModel({
                duration_minutes: createDoctorScheduleDto.slot_duration_minutes,
                startTime: startTime,
                endTime: endTime,
                schedule: savedDoctorSchedule._id,
                status: ScheduleSlotStatus.FREE
            })
            await newScheduleSlot.save();
            startTime = endTime
            endTime = moment(startTime, 'HH:mm')
                .add(duration, 'minutes')
                .format('HH:mm');
        }
        return savedDoctorSchedule
    }

    async findAvailableSlotsByDoctorId(doctorId: string, queryOptions: GetAvailableSlotsQueryOptions) {

        const doctorSchedule = await this.doctorScheduleModel.findOne({
            doctor: new Types.ObjectId(doctorId),
            date: queryOptions.date,
        })
        console.log({ doctorSchedule })
        const availableSlots = await this.scheduleSlotModel.find({
            schedule: doctorSchedule?._id,
            // status: "available"
        })

        return availableSlots;
    }

    async getMySchedules(userId: string) {
        const doctor = await this.doctor.findOne({
            user: userId
        })
        if (!doctor) {
            throw new HttpException('Doctor not found', HttpStatus.NOT_FOUND);

        }
        return await this.doctorScheduleModel.find({
            doctor: doctor._id
        })
    }



}
