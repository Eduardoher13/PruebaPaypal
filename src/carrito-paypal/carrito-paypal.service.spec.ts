import { Test, TestingModule } from '@nestjs/testing';
import { CarritoService } from './carrito-paypal.service';

describe('CarritoPaypalService', () => {
  let service: CarritoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CarritoService],
    }).compile();

    service = module.get<CarritoService>(CarritoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
