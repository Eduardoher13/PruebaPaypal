import { CarritoItem } from "./carrito-paypalItem.entity";

export class Carrito {
  userId: number;
  items: CarritoItem[];
}
