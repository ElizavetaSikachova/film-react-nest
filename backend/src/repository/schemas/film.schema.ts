import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export type FilmDocument = Film & Document;

export interface ScheduleItem {
  id: string;
  daytime: string;
  hall: string;
  rows: number;
  seats: number;
  price: number;
  taken?: string[];
}

@Schema({ collection: 'films' })
export class Film {
  @Prop({ required: true })
  id?: string;

  @Prop()
  rating?: number;

  @Prop()
  director?: string;

  @Prop({ type: [String] })
  tags?: string[];

  @Prop()
  title?: string;

  @Prop()
  about?: string;

  @Prop()
  description?: string;

  @Prop()
  image?: string;

  @Prop()
  cover?: string;

  @Prop({ type: [MongooseSchema.Types.Mixed], default: [] })
  schedule?: ScheduleItem[];
}

export const FilmSchema = SchemaFactory.createForClass(Film);
