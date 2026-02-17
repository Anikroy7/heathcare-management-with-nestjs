import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { AppointmentsController } from './appointments.controller';
import { AppointmentsService } from './appointments.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Appointment, AppointmentSchema } from './schemas/appointment.schema';
import { Patient, PatientSchema } from 'src/patients/schemas/patient.schema';
import { Doctor, DoctorSchema } from 'src/doctors/schemas/doctor.schema';
import { User, UserSchema } from 'src/users/schemas/user.schema';
import { ScheduleSlot, scheduleSlotSchema } from 'src/schedule_slots/schemas/schedule_slots.schema';
import { DoctorSchedule, DoctorScheduleSchema } from 'src/doctor_schedules/schemas/doctor_schedule.schema';
import { LoggerMiddleware } from 'src/common/middleware/logger.middleware';

@Module({
  imports: [MongooseModule.forFeature([
    { name: Appointment.name, schema: AppointmentSchema },
    { name: Patient.name, schema: PatientSchema },
    { name: Doctor.name, schema: DoctorSchema },
    { name: User.name, schema: UserSchema },
    { name: ScheduleSlot.name, schema: scheduleSlotSchema },
    { name: DoctorSchedule.name, schema: DoctorScheduleSchema }
  ])],
  controllers: [AppointmentsController],
  providers: [AppointmentsService]
})
export class AppointmentsModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware)
      .forRoutes(
        {
          path: 'appointments',           
          method: RequestMethod.POST
        }
      )
  }
}
