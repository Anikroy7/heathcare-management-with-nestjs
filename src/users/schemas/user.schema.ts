import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type UserDocument = HydratedDocument<User>;
export enum UserRole {
    PATIENT = 'patient',
    DOCTOR = 'doctor'
}
@Schema()
export class User {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true, unique: true })
    email: string;

    @Prop({ required: true })
    password: string;

    @Prop({ required: true, enum: UserRole })
    role: UserRole

    @Prop({ default: true })
    isActive: boolean;

    @Prop({ unique: true, required: true })
    phone: string;

}


export const UserSchema = SchemaFactory.createForClass(User);