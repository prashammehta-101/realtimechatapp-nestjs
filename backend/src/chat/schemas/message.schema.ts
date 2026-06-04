import {Prop, Schema, SchemaFactory} from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type MessageDocument = Message & Document;

@Schema({ timestamps: true })
export class Message {
    @Prop({ required: true })
    username!: string;

    @Prop({ required: true })
    room!: string;

    @Prop({ required: true })
    text!: string;
}

export const MessageSchema = SchemaFactory.createForClass(Message);