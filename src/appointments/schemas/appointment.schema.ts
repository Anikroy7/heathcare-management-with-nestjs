import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument } from "mongoose";
import { DoctorSchedule } from "src/doctor_schedules/schemas/doctor_schedule.schema";
import { Doctor } from "src/doctors/schemas/doctor.schema";
import { Patient } from "src/patients/schemas/patient.schema";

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
    patient: Patient;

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
    schedule: DoctorSchedule;

    @Prop({
        default: AppointmentStatus.PENDING,
        enum: AppointmentStatus
    })
    status: AppointmentStatus
}

export const AppointmentSchema = SchemaFactory.createForClass(Appointment)
