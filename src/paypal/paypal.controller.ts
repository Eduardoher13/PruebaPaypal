import { Controller, Post, Body, Param } from '@nestjs/common';
import { PaypalService } from './paypal.service';

@Controller('paypal')
export class PaypalController {
  constructor(private paypal: PaypalService) { }

  @Post('create-order')
  createOrder(@Body() body: { total: string }) {
    return this.paypal.createOrder(body.total);
  }

  @Post('capture/:orderId')
  captureOrder(@Param('orderId') orderId: string) {
    return this.paypal.captureOrder(orderId);
  }
}
