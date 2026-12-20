import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { OrderDto, TicketDto } from './dto/order.dto';
import { FilmsRepository } from '../repository/films.repository';

@Injectable()
export class OrderService {
  constructor(private readonly filmsRepository: FilmsRepository) {}

  async create(dto: OrderDto): Promise<{ total: number; items: TicketDto[] }> {
    if (!dto.tickets || dto.tickets.length === 0) {
      throw new BadRequestException('Список билетов пуст');
    }

    // Группируем билеты по film + session
    const grouped = new Map<
      string,
      { film: string; session: string; tickets: TicketDto[] }
    >();

    for (const ticket of dto.tickets) {
      const key = `${ticket.film}:${ticket.session}`;
      if (!grouped.has(key)) {
        grouped.set(key, {
          film: ticket.film,
          session: ticket.session,
          tickets: [],
        });
      }
      grouped.get(key)!.tickets.push(ticket);
    }

    // Проверяем и бронируем каждую группу
    for (const { film, session, tickets } of grouped.values()) {
      const sessionData = await this.filmsRepository.findSession(film, session);
      if (!sessionData) {
        throw new NotFoundException(
          `Сеанс ${session} фильма ${film} не найден`,
        );
      }

      const taken = new Set<string>(sessionData.taken ?? []);
      const seatsToTake: string[] = [];

      for (const ticket of tickets) {
        const seatKey = `${ticket.row}:${ticket.seat}`;

        // Проверка диапазона места
        if (
          ticket.row < 1 ||
          ticket.row > sessionData.rows ||
          ticket.seat < 1 ||
          ticket.seat > sessionData.seats
        ) {
          throw new BadRequestException(
            `Место ${seatKey} вне зала (ряды: ${sessionData.rows}, места: ${sessionData.seats})`,
          );
        }

        // Проверка, что место не занято в БД
        if (taken.has(seatKey)) {
          throw new BadRequestException(`Место ${seatKey} уже занято`);
        }

        // Проверка дублей в самом запросе
        if (seatsToTake.includes(seatKey)) {
          throw new BadRequestException(
            `Место ${seatKey} указано в заказе дважды`,
          );
        }

        seatsToTake.push(seatKey);
      }

      // Атомарно сохраняем места
      const ok = await this.filmsRepository.addTakenSeats(
        film,
        session,
        seatsToTake,
      );
      if (!ok) {
        throw new BadRequestException(
          `Не удалось забронировать места для сеанса ${session} (возможно, уже заняты)`,
        );
      }
    }

    // Возвращаем билеты с присвоенными id (как в OpenAPI)
    const items = dto.tickets.map((ticket) => ({
      ...ticket,
      id: crypto.randomUUID(),
    }));

    return { total: items.length, items };
  }
}
