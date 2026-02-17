import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument, Types } from "mongoose";
import { User } from "src/users/schemas/user.schema";

export type DoctorDocument = HydratedDocument<Doctor>

@Schema({ timestamps: true })

export class Doctor {
    @Prop({
        required: true,
        ref: "User",
        type: mongoose.Schema.Types.ObjectId,
    })
    user: Types.ObjectId;

    @Prop({ required: true })
    specialization: string;

    @Prop({ required: true, unique: true })
    license_number: string;

    @Prop({ required: true })
    address: string;
}


export const DoctorSchema = SchemaFactory.createForClass(Doctor)


