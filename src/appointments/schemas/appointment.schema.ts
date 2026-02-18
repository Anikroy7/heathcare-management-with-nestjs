import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument, Types } from "mongoose";
import { ScheduleSlot } from "src/schedule_slots/schemas/schedule_slots.schema";
import { Doctor } from "src/doctors/schemas/doctor.schema";

export enum AppointmentStatus {
    VISITED = "visited",
    PENDING = "pending",
    CANCELED = "canceled"
}
export type AppointmentDocument = HydratedDocument<Appointment>

@Schema({ timestamps: true })

export class Appointment {
    @Prop({
        required: true,
        ref: "Patient",
        type: mongoose.Schema.Types.ObjectId,
    })
    patient: Types.ObjectId;

    @Prop({
        required: true,
        ref: "Doctor",
        type: mongoose.Schema.Types.ObjectId,
    })
    doctor: Doctor;

    @Prop({
        required: true,
        ref: "DoctorSchedule",
        type: mongoose.Schema.Types.ObjectId,
    })
    schedule: Types.ObjectId;

    @Prop({
        required: true,
        ref: "ScheduleSlot",
        type: mongoose.Schema.Types.ObjectId,
    })
    scheduleSlot: Types.ObjectId;

    @Prop({
        default: AppointmentStatus.PENDING,
        enum: AppointmentStatus
    })
    status: AppointmentStatus
}

export const AppointmentSchema = SchemaFactory.createForClass(Appointment)
