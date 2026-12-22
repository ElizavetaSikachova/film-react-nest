import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Film } from './entities/film.entity';
import { Schedule } from './entities/schedule.entity';
import { FilmDto } from '../films/dto/films.dto';
import { ScheduleDto } from '../films/dto/schedule.dto';

@Injectable()
export class FilmsRepository {
  constructor(
    @InjectRepository(Film)
    private readonly filmRepository: Repository<Film>,
    @InjectRepository(Schedule)
    private readonly scheduleRepository: Repository<Schedule>,
  ) {}

  async findAll(): Promise<FilmDto[]> {
    const films = await this.filmRepository.find();
    return films.map((film) => this.toFilmDto(film));
  }

  async findSchedule(filmId: string): Promise<ScheduleDto[]> {
    const schedules = await this.scheduleRepository.find({
      where: { filmId },
    });
    return schedules.map((item) => this.toScheduleDto(item));
  }

  async findSession(
    filmId: string,
    sessionId: string,
  ): Promise<Schedule | null> {
    return this.scheduleRepository.findOne({
      where: { id: sessionId, filmId },
    });
  }

  async addTakenSeats(
    filmId: string,
    sessionId: string,
    seats: string[],
  ): Promise<boolean> {
    const session = await this.findSession(filmId, sessionId);
    if (!session) return false;

    const alreadyTaken = this.parseTaken(session.taken);
    const conflict = seats.some((seat) => alreadyTaken.includes(seat));
    if (conflict) return false;

    const updatedTaken = [...alreadyTaken, ...seats].join(',');
    await this.scheduleRepository.update(sessionId, { taken: updatedTaken });
    return true;
  }

  private parseTaken(taken: string | null | undefined): string[] {
    if (!taken) return [];
    return taken.split(',').filter(Boolean);
  }

  private toFilmDto(film: Film): FilmDto {
    return {
      id: film.id,
      rating: film.rating,
      director: film.director,
      tags: film.tags
        ? film.tags
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean)
        : [],
      title: film.title,
      about: film.about,
      description: film.description,
      image: film.image,
      cover: film.cover,
    };
  }

  private toScheduleDto(item: Schedule): ScheduleDto {
    return {
      id: item.id,
      daytime: item.daytime,
      hall: String(item.hall),
      rows: item.rows,
      seats: item.seats,
      price: item.price,
      taken: this.parseTaken(item.taken),
    };
  }
}
