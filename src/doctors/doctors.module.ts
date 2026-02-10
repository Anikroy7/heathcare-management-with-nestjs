import { Module } from '@nestjs/common';
import { DoctorsController } from './doctors.controller';
import { DoctorsService } from './doctors.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Doctor, DoctorSchema } from './schemas/doctor.schema';
import { User, UserSchema } from 'src/users/schemas/user.schema';

@Module({
  imports: [MongooseModule.forFeature([
    {
      name: Doctor.name,
      schema: DoctorSchema
    },
    {
      name: User.name,
      schema: UserSchema
    }
  ])],
  controllers: [DoctorsController],
  providers: [DoctorsService]
})
export class DoctorsModule { }
