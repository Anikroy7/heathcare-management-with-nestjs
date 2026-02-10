import { Module } from '@nestjs/common';
import { ScheduleSlotsController } from './schedule_slots.controller';
import { ScheduleSlot, scheduleSlotSchema } from './schemas/schedule_slots.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { ScheduleSlotsService } from './schedule_slots.service';

@Module({
  imports: [MongooseModule.forFeature([{name: ScheduleSlot.name, schema: scheduleSlotSchema}])],
  controllers: [ScheduleSlotsController],
  providers: [ScheduleSlotsService],
  exports: [ScheduleSlotsService]
})
export class ScheduleSlotsModule {}
