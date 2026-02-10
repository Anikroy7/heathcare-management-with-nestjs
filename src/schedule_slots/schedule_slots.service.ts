import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { ScheduleSlot } from './schemas/schedule_slots.schema';
import { Model } from 'mongoose';
import { CreateScheduleSlotDto } from './dto/schedule-slots';

@Injectable()
export class ScheduleSlotsService {
    constructor(@InjectModel(ScheduleSlot.name) private readonly scheduleSlot: Model<ScheduleSlot>) { }

    async create(createScheduleSlotDto: CreateScheduleSlotDto): Promise<ScheduleSlot> {
        const newScheduleSlotDto = new this.scheduleSlot(createScheduleSlotDto);
        return newScheduleSlotDto.save()
    }
}
