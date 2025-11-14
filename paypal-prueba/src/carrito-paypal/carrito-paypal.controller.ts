import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CarritoService } from './carrito-paypal.service';
import { CreateCarritoPaypalDto } from './dto/create-carrito-paypal.dto';
import { UpdateCarritoPaypalDto } from './dto/update-carrito-paypal.dto';

@Controller('carrito-paypal')
export class CarritoPaypalController {
  carritoService: any;
  constructor(private readonly carritoPaypalService: CarritoService) {}

   // TEMPORAL: userId va por parámetro
  @Post(':userId')
  addItem(
    @Param('userId') userId: number,
    @Body() dto: CreateCarritoPaypalDto
  ) {
    return this.carritoService.addItem(Number(userId), dto);
  }


    @Get(':userId')
  getCarrito(@Param('userId') userId: number) {
    return this.carritoService.getUserCart(Number(userId));
  }

   @Delete(':userId/:productId')
  removeItem(
    @Param('userId') userId: number,
    @Param('productId') productId: number
  ) {
    return this.carritoService.removeItem(Number(userId), Number(productId));
  }
  @Delete('clear/:userId')
  clear(@Param('userId') userId: number) {
    return this.carritoService.clearCart(Number(userId));
  }

}
