import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CarritoPaypalModule } from './carrito-paypal/carrito-paypal.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [CarritoPaypalModule, ConfigModule.forRoot({
    isGlobal: true
  })],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
