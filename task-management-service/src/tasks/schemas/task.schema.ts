import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TaskDocument = Task & Document;
//can use timestamp in schema for automatic date handling
@Schema()
export class Task {
  @Prop({ required: true })
  patientId: string;

  @Prop({
    enum: ['IMAGE_UPLOAD', 'DIAGNOSIS_CREATION', 'DIAGNOSIS_CONFIRMATION'],
  })
  type: string;

  @Prop()
  diagnosisText?: string;

  @Prop({ default: Date.now })
  timestamp: Date;
}

export const TaskSchema = SchemaFactory.createForClass(Task);
