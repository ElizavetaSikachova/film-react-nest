import { Body, Controller, Post } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderDto, TicketDto } from './dto/order.dto';

@Controller('order')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  async create(
    @Body() dto: OrderDto,
  ): Promise<{ total: number; items: TicketDto[] }> {
    return this.orderService.create(dto);
  }
}
