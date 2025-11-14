import { Test, TestingModule } from '@nestjs/testing';
import { CarritoPaypalController } from './carrito-paypal.controller';
import { CarritoPaypalService } from './carrito-paypal.service';

describe('CarritoPaypalController', () => {
  let controller: CarritoPaypalController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CarritoPaypalController],
      providers: [CarritoPaypalService],
    }).compile();

    controller = module.get<CarritoPaypalController>(CarritoPaypalController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
