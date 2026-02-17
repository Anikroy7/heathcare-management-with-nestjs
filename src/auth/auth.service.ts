import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from 'src/users/schemas/user.schema';
import { LoginDto } from './dto/auth.dto';
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

@Injectable()
export class AuthService {
    constructor(@InjectModel(User.name) private userModel: Model<User>) { }

    async login(loginDto: LoginDto) {
        const user = await this.userModel.findOne({ email: loginDto.email });
        if (!user) {
            throw new HttpException('Wrong email or password!', HttpStatus.NOT_FOUND);
        }
        const matchedPassword = await bcrypt.compare(loginDto.password, user.password)

        if (!matchedPassword) {
            throw new HttpException('Wrong email or password!', HttpStatus.NOT_FOUND);
        }
        const jwtPayload = {
            userId: user._id,
            email: user.email,
            role: user.role,
        };

        const accessToken = jwt.sign(jwtPayload, process.env.ACCESS_TOKEN_SECRET, {
            expiresIn: "1d",
        });

        return {
            accessToken,
            user: {
                email: user.email,
                role: user.role,
                _id: user._id
            }
        };
    }

}
