import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument, Types } from "mongoose";
import { Appointment } from "src/appointments/schemas/appointment.schema";

export type PrescriptionDocument = HydratedDocument<Prescription>

@Schema({ timestamps: true })
export class Prescription {
    @Prop({
        required: true,
        ref: "Appointment",
        type: mongoose.Schema.Types.ObjectId,
    })
    appointment: Types.ObjectId;

    @Prop({
        required: true,
        ref: "Patient",
        type: mongoose.Schema.Types.ObjectId,
    })
    patient: Types.ObjectId;

    @Prop({
        required: true,
        ref: "Dotor",
        type: mongoose.Schema.Types.ObjectId,
    })
    doctor: Types.ObjectId;

    @Prop({
        required: true
    })
    description: string;

    @Prop({
        default: null
    })
    followUpDate: Date
}

export const PrescriptionSchema = SchemaFactory.createForClass(Prescription)
