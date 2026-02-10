import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectConnection, InjectModel } from '@nestjs/mongoose';
import { Patient } from './schemas/patient.schema';
import { Connection, Model } from 'mongoose';
import { CreatePatientDto } from './dto/create-patient.dto';
import { User, UserRole } from 'src/users/schemas/user.schema';
import bcrypt from "bcrypt";


@Injectable()
export class PatientsService {

    constructor(
        @InjectModel(Patient.name) private patientModel: Model<Patient>,
        @InjectModel(User.name) private userModel: Model<User>,
        @InjectConnection() private readonly connection: Connection
    ) { }

    async create(createPatientDto: CreatePatientDto): Promise<Patient> {
        const connection = await this.connection.startSession();
        const isUserAlreadyExits = await this.userModel.findOne({ email: createPatientDto.email });
        if (isUserAlreadyExits) {
            throw new BadRequestException('Email already registered');
        }
        const hashedPassword = await bcrypt.hash(createPatientDto.password, 10);

        const newUser = new this.userModel({
            email: createPatientDto.email,
            name: createPatientDto.name,
            password: hashedPassword,
            role: UserRole.PATIENT,
            phone: createPatientDto.phone,
            isActive: true,
        })

        const savedUser = await newUser.save();

        const newPatient = new this.patientModel({
            date_of_birth: createPatientDto.date_of_birth,
            gender: createPatientDto.gender,
            user: savedUser._id
        })

        return newPatient.save();
    }

}
