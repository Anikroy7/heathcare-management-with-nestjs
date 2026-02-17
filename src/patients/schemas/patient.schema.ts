import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument, Types } from "mongoose";
import { User } from "src/users/schemas/user.schema";


export type PatientDocument = HydratedDocument<Patient>;

export enum Gender {
    Male = 'male',
    Female = 'female',
}

@Schema({ timestamps: true })

export class Patient {
    @Prop({
        required: true,
        ref: "User",
        type: mongoose.Schema.Types.ObjectId,
    })
    user: Types.ObjectId;

    @Prop({ required: true })
    date_of_birth: Date;

    @Prop({ required: true, enum: Gender, lowercase: true })
    gender: Gender;
}

export const PatientSchema = SchemaFactory.createForClass(Patient);
