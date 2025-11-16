import { Test, TestingModule } from '@nestjs/testing';
import { CarritoPaypalController } from './carrito-paypal.controller';
import { CarritoService } from './carrito-paypal.service';

describe('CarritoPaypalController', () => {
  let controller: CarritoPaypalController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CarritoPaypalController],
      providers: [CarritoService],
    }).compile();

    controller = module.get<CarritoPaypalController>(CarritoPaypalController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
