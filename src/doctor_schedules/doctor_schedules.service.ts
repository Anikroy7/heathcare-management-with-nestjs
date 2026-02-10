import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { DoctorSchedule } from './schemas/doctor_schedule.schema';
import { Model } from 'mongoose';
import { CreateDoctorScheduleDto } from './dto/create-doctor-schedule';
import moment from 'moment';
import { ScheduleSlot, ScheduleSlotStatus } from 'src/schedule_slots/schemas/schedule_slots.schema';

@Injectable()
export class DoctorSchedulesService {
    constructor(
        @InjectModel(DoctorSchedule.name) private readonly doctorScheduleModel: Model<DoctorSchedule>,
        @InjectModel(ScheduleSlot.name) private readonly scheduleSlotModel: Model<ScheduleSlot>
    ) { }

    async create(createDoctorScheduleDto: CreateDoctorScheduleDto): Promise<DoctorSchedule> {
        const newDoctorSchedule = new this.doctorScheduleModel(createDoctorScheduleDto)
        const savedDoctorSchedule = await newDoctorSchedule.save();

        let startIndex = 1;
        let startTime = createDoctorScheduleDto.startTime;
        const duration = createDoctorScheduleDto.slot_duration_minutes;
        let endTime = moment(startTime, 'HH:mm')
            .add(duration, 'minutes')
            .format('HH:mm');

        for (let index = startIndex; index <= createDoctorScheduleDto.totalSlot; index++) {
            const newScheduleSlot = new this.scheduleSlotModel({
                day_of_week: createDoctorScheduleDto.day_of_week,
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

}
