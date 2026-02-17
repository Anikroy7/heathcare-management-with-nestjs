import { Module } from '@nestjs/common';
import { DoctorSchedulesController } from './doctor_schedules.controller';
import { DoctorSchedulesService } from './doctor_schedules.service';
import { MongooseModule } from '@nestjs/mongoose';
import { DoctorSchedule, DoctorScheduleSchema } from './schemas/doctor_schedule.schema';
import { ScheduleSlot, scheduleSlotSchema } from 'src/schedule_slots/schemas/schedule_slots.schema';
import { Doctor, DoctorSchema } from 'src/doctors/schemas/doctor.schema';

@Module({
  imports: [MongooseModule.forFeature([
    { name: DoctorSchedule.name, schema: DoctorScheduleSchema },
    { name: ScheduleSlot.name, schema: scheduleSlotSchema },
    { name: Doctor.name, schema: DoctorSchema }
  ])],
  controllers: [DoctorSchedulesController],
  providers: [DoctorSchedulesService]
})
export class DoctorSchedulesModule { }
