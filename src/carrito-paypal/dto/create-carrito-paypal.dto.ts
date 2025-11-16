import { IsNumber, Min } from "class-validator";

export class CreateCarritoPaypalDto {
     @IsNumber()
  productId: number;

  @IsNumber()
  @Min(1)
  quantity: number;

  @IsNumber()
  price: number;
}
