import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CarritoPaypalModule } from './carrito-paypal/carrito-paypal.module';
import { ConfigModule } from '@nestjs/config';
import { PaypalController } from './paypal/paypal.controller';
import { PaypalService } from './paypal/paypal.service';

@Module({
  imports: [CarritoPaypalModule, ConfigModule.forRoot({
    isGlobal: true
  })],
  controllers: [AppController, PaypalController],
  providers: [AppService, PaypalService],
})
export class AppModule { }
