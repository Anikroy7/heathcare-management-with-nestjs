import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import e from "express";
import mongoose, { HydratedDocument } from "mongoose";
import { Doctor } from "src/doctors/schemas/doctor.schema";


export type DoctorScheduleDocument = HydratedDocument<DoctorSchedule>

@Schema({ timestamps: true })

export class DoctorSchedule {
    @Prop({
        required: true,
        type: mongoose.Schema.Types.ObjectId,
        ref: "Doctor"
    })
    doctor: Doctor;

    @Prop({
        required: true
    })
    day_of_week: number;

    @Prop({
        required: true,
        type: String,
        match: /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/
    })
    startTime: string;

    @Prop({
        required: true,
    })
    totalSlot: number;

    @Prop({
        required: true,
        min: 15,
        max: 60
    })
    slot_duration_minutes: number;

    @Prop({
        default: true
    })
    isActive: boolean;

    @Prop({
        required: true
    })
    date: Date
}


export const DoctorScheduleSchema = SchemaFactory.createForClass(DoctorSchedule);


DoctorScheduleSchema.index(
    {
        doctor: 1,
        day_of_week: 1
    }, {
    unique: true
}
)