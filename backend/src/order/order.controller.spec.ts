import { Test, TestingModule } from '@nestjs/testing';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { OrderDto, TicketDto } from './dto/order.dto';

describe('OrderController', () => {
  let controller: OrderController;
  let service: OrderService;

  const mockOrderService = {
    create: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OrderController],
      providers: [
        {
          provide: OrderService,
          useValue: mockOrderService,
        },
      ],
    }).compile();

    controller = module.get<OrderController>(OrderController);
    service = module.get<OrderService>(OrderService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create an order successfully', async () => {
      const orderDto: OrderDto = {
        email: 'test@test.com',
        phone: '+79999999999',
        tickets: [
          {
            film: '1',
            session: 'session1',
            daytime: '2024-01-01T19:00:00Z',
            row: 1,
            seat: 1,
            price: 500,
          },
        ],
      };

      const mockTickets: TicketDto[] = [
        {
          film: '1',
          session: 'session1',
          daytime: '2024-01-01T19:00:00Z',
          row: 1,
          seat: 1,
          price: 500,
        },
      ];

      const expected = { total: 1, items: mockTickets };
      mockOrderService.create.mockResolvedValue(expected);

      const result = await controller.create(orderDto);

      expect(result).toEqual(expected);
      expect(service.create).toHaveBeenCalledWith(orderDto);
    });

    it('should create an order with multiple tickets', async () => {
      const orderDto: OrderDto = {
        email: 'test@test.com',
        phone: '+79999999999',
        tickets: [
          {
            film: '1',
            session: 'session1',
            daytime: '2024-01-01T19:00:00Z',
            row: 1,
            seat: 1,
            price: 500,
          },
          {
            film: '1',
            session: 'session1',
            daytime: '2024-01-01T19:00:00Z',
            row: 1,
            seat: 2,
            price: 500,
          },
        ],
      };

      const mockTickets: TicketDto[] = [
        {
          film: '1',
          session: 'session1',
          daytime: '2024-01-01T19:00:00Z',
          row: 1,
          seat: 1,
          price: 500,
        },
        {
          film: '1',
          session: 'session1',
          daytime: '2024-01-01T19:00:00Z',
          row: 1,
          seat: 2,
          price: 500,
        },
      ];

      const expected = { total: 2, items: mockTickets };
      mockOrderService.create.mockResolvedValue(expected);

      const result = await controller.create(orderDto);

      expect(result).toEqual(expected);
      expect(result.total).toBe(2);
    });

    it('should handle order creation errors', async () => {
      const orderDto: OrderDto = {
        email: 'test@test.com',
        phone: '+79999999999',
        tickets: [],
      };

      mockOrderService.create.mockRejectedValue(
        new Error('Order creation failed'),
      );

      await expect(controller.create(orderDto)).rejects.toThrow(
        'Order creation failed',
      );
      expect(service.create).toHaveBeenCalledWith(orderDto);
    });
  });
});
