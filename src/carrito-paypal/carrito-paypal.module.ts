import { Module } from '@nestjs/common';
import { CarritoService } from './carrito-paypal.service';
import { CarritoPaypalController } from './carrito-paypal.controller';

@Module({
  controllers: [CarritoPaypalController],
  providers: [CarritoService],
})
export class CarritoPaypalModule { }
