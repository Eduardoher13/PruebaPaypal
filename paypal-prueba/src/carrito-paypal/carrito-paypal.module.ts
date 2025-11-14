import { Module } from '@nestjs/common';
import { CarritoPaypalService } from './carrito-paypal.service';
import { CarritoPaypalController } from './carrito-paypal.controller';

@Module({
  controllers: [CarritoPaypalController],
  providers: [CarritoPaypalService],
})
export class CarritoPaypalModule {}
