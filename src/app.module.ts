import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module';
import { PatientsModule } from './patients/patients.module';
import { DoctorsModule } from './doctors/doctors.module';
import { DoctorSchedulesModule } from './doctor_schedules/doctor_schedules.module';
import { ScheduleSlotsModule } from './schedule_slots/schedule_slots.module';

@Module({
  imports: [UsersModule, MongooseModule.forRoot('mongodb://localhost:27017/nest-db'), PatientsModule, DoctorsModule, DoctorSchedulesModule, ScheduleSlotsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
