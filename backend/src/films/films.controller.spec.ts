import { Test, TestingModule } from '@nestjs/testing';
import { FilmsController } from './films.controller';
import { FilmsService } from './films.service';
import { FilmDto } from './dto/films.dto';
import { ScheduleDto } from './dto/schedule.dto';

describe('FilmsController', () => {
  let controller: FilmsController;
  let service: FilmsService;

  const mockFilmsService = {
    findAll: jest.fn(),
    findSchedule: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FilmsController],
      providers: [
        {
          provide: FilmsService,
          useValue: mockFilmsService,
        },
      ],
    }).compile();

    controller = module.get<FilmsController>(FilmsController);
    service = module.get<FilmsService>(FilmsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('findAll', () => {
    it('should return all films', async () => {
      const mockFilms: FilmDto[] = [
        {
          id: '1',
          title: 'Film 1',
          description: 'Description 1',
          image: 'image1.jpg',
          rating: 8.5,
        },
      ];
      const expected = { total: 1, items: mockFilms };

      mockFilmsService.findAll.mockResolvedValue(expected);

      const result = await controller.findAll();

      expect(result).toEqual(expected);
      expect(service.findAll).toHaveBeenCalled();
    });

    it('should return empty list when no films', async () => {
      const expected = { total: 0, items: [] };
      mockFilmsService.findAll.mockResolvedValue(expected);

      const result = await controller.findAll();

      expect(result).toEqual(expected);
    });
  });

  describe('findSchedule', () => {
    it('should return schedule for a film', async () => {
      const filmId = '1';
      const mockSchedule: ScheduleDto[] = [
        {
          id: 'schedule1',
          daytime: '2024-01-01T19:00:00Z',
          hall: '1',
          seats: 100,
          rows: 10,
          price: 500,
          taken: [],
        },
      ];
      const expected = { total: 1, items: mockSchedule };

      mockFilmsService.findSchedule.mockResolvedValue(expected);

      const result = await controller.findSchedule(filmId);

      expect(result).toEqual(expected);
      expect(service.findSchedule).toHaveBeenCalledWith(filmId);
    });

    it('should return empty schedule when no sessions', async () => {
      const filmId = '1';
      const expected = { total: 0, items: [] };
      mockFilmsService.findSchedule.mockResolvedValue(expected);

      const result = await controller.findSchedule(filmId);

      expect(result).toEqual(expected);
    });
  });
});
