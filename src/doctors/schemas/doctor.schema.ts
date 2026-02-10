import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type DoctorDocument = HydratedDocument<Doctor>

@Schema({ timestamps: true })

export class Doctor {

    @Prop({ required: true })
    specialization: string;

    @Prop({ required: true, unique: true })
    license_number: string;

    @Prop({ required: true })
    address: string;
}


export const doctorSchema = SchemaFactory.createForClass(Doctor)
