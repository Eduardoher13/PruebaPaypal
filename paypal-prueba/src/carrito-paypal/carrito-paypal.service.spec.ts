import { Test, TestingModule } from '@nestjs/testing';
import { CarritoPaypalService } from './carrito-paypal.service';

describe('CarritoPaypalService', () => {
  let service: CarritoPaypalService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CarritoPaypalService],
    }).compile();

    service = module.get<CarritoPaypalService>(CarritoPaypalService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
