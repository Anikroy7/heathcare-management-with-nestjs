import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument } from "mongoose";
import { DoctorSchedule } from "src/doctor_schedules/schemas/doctor_schedule.schema";


export type ScheduleSlotDocument = HydratedDocument<ScheduleSlot>

export enum ScheduleSlotStatus {
    BOOKED = "booked",
    FREE = "free",
    CANCELED = "canceled"
}

@Schema({ timestamps: true })

export class ScheduleSlot {
    @Prop({
        required: true,
        ref: "DoctorSchedule",
        type: mongoose.Schema.Types.ObjectId,
    })
    schedule: DoctorSchedule;

    @Prop({
        required: true,
        min: 1,
        max: 7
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
        type: String,
        match: /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/,
        validate: {
            validator: function (end: string) {
                return this.startTime < end;
            },
            message: 'End time must be after start time',
        },
    })

    @Prop({
        required: true,
        max: 60
    })
    duration_minutes: number;

    @Prop({
        required: true,
        default: ScheduleSlotStatus.FREE,
        enum: ScheduleSlotStatus
    })
    status: ScheduleSlotStatus

}



export const scheduleSlotSchema = SchemaFactory.createForClass(ScheduleSlot)