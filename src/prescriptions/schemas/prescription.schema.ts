import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument } from "mongoose";
import { Appointment } from "src/appointments/schemas/appointment.schema";

export type PrescriptionDocument = HydratedDocument<Prescription>

@Schema({ timestamps: true })
export class Prescription {
    @Prop({
        required: true,
        ref: "Appointment",
        type: mongoose.Schema.Types.ObjectId,
    })
    appointment: Appointment;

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
