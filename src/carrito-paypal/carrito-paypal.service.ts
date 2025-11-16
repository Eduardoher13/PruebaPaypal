import { Injectable } from '@nestjs/common';
import { CreateCarritoPaypalDto } from './dto/create-carrito-paypal.dto';
import { UpdateCarritoPaypalDto } from './dto/update-carrito-paypal.dto';
import { Carrito } from './entities/carrito-paypal.entity';

@Injectable()
export class CarritoService {
  private carritos: Carrito[] = [];

  private getCarrito(userId: number): Carrito {
    let carrito = this.carritos.find(c => c.userId === userId);
    if (!carrito) {
      carrito = { userId, items: [] };
      this.carritos.push(carrito);
    }
    return carrito;
  }

  addItem(userId: number, dto: CreateCarritoPaypalDto) {
    const carrito = this.getCarrito(userId);

    const itemExistente = carrito.items.find(i => i.productId === dto.productId);

    if (itemExistente) {
      itemExistente.quantity += dto.quantity;
    } else {
      carrito.items.push(dto);
    }

    return carrito;
  }

  getUserCart(userId: number) {
    return this.getCarrito(userId);
  }

  removeItem(userId: number, productId: number) {
    const carrito = this.getCarrito(userId);
    carrito.items = carrito.items.filter(i => i.productId !== productId);
    return carrito;
  }

  clearCart(userId: number) {
    const carrito = this.getCarrito(userId);
    carrito.items = [];
    return carrito;
  }
}
