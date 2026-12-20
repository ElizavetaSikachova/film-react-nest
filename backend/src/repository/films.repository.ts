import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Film, FilmDocument, ScheduleItem } from './schemas/film.schema';
import { FilmDto } from '../films/dto/films.dto';
import { ScheduleDto } from '../films/dto/schedule.dto';

@Injectable()
export class FilmsRepository {
  constructor(
    @InjectModel(Film.name) private readonly filmModel: Model<FilmDocument>,
  ) {}

  async findAll(): Promise<FilmDto[]> {
    const films = await this.filmModel.find().lean().exec();
    return films.map((film) => this.toFilmDto(film));
  }

  async findSchedule(filmId: string): Promise<ScheduleDto[]> {
    const film = await this.filmModel.findOne({ id: filmId }).lean().exec();
    if (!film || !film.schedule) {
      return [];
    }
    return film.schedule.map((item) => this.toScheduleDto(item));
  }

  async findSession(filmId: string, sessionId: string) {
    const film = await this.filmModel.findOne({ id: filmId }).lean().exec();
    if (!film) return null;
    const session = (film.schedule ?? []).find((s) => s.id === sessionId);
    return session ?? null;
  }

  async addTakenSeats(
    filmId: string,
    sessionId: string,
    seats: string[],
  ): Promise<boolean> {
    const session = await this.findSession(filmId, sessionId);
    if (!session) return false;

    const alreadyTaken = new Set(session.taken ?? []);
    const conflict = seats.some((seat) => alreadyTaken.has(seat));
    if (conflict) return false;

    const result = await this.filmModel.updateOne(
      {
        id: filmId,
        schedule: {
          $elemMatch: {
            id: sessionId,
            taken: { $nin: seats },
          },
        },
      },
      {
        $addToSet: {
          'schedule.$.taken': { $each: seats },
        },
      },
    );

    return result.modifiedCount > 0;
  }

  private toFilmDto(film: FilmDocument): FilmDto {
    return {
      id: film.id,
      rating: film.rating,
      director: film.director,
      tags: film.tags,
      title: film.title,
      about: film.about,
      description: film.description,
      image: film.image,
      cover: film.cover,
    };
  }

  private toScheduleDto(item: ScheduleItem): ScheduleDto {
    return {
      id: item.id,
      daytime: item.daytime,
      hall: item.hall,
      rows: item.rows,
      seats: item.seats,
      price: item.price,
      taken: item.taken ?? [],
    };
  }
}
