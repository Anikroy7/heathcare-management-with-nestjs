import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Doctor } from './schemas/doctor.schema';
import { Model } from 'mongoose';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { User, UserRole } from 'src/users/schemas/user.schema';
import bcrypt from "bcrypt";

@Injectable()
export class DoctorsService {
    constructor(
        @InjectModel(Doctor.name) private readonly doctorModel: Model<Doctor>,
        @InjectModel(User.name) private userModel: Model<User>,

    ) { }

    async create(createDoctorDto: CreateDoctorDto): Promise<Doctor> {
        const isUserAlreadyExits = await this.userModel.findOne({ email: createDoctorDto.email });
        if (isUserAlreadyExits) {
            throw new BadRequestException('Email already registered');
        }
        const hashedPassword = await bcrypt.hash(createDoctorDto.password, 10);

        const newUser = new this.userModel({
            email: createDoctorDto.email,
            name: createDoctorDto.name,
            password: hashedPassword,
            role: UserRole.DOCTOR,
            phone: createDoctorDto.phone,
            isActive: true,
        })

        const savedUser = await newUser.save();

        //create doctor

        const newDoctor = new this.doctorModel({
            address: createDoctorDto.address,
            license_number: createDoctorDto.license_number,
            specialization: createDoctorDto.specialization,
            user: savedUser._id
        })

        return newDoctor.save();
    }
    
    async getAllDoctors() {
        return await this.doctorModel.find({}).populate('user', 'name email phone');
    }
}
