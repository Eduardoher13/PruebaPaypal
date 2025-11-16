import { PartialType } from '@nestjs/mapped-types';
import { CreateCarritoPaypalDto } from './create-carrito-paypal.dto';

export class UpdateCarritoPaypalDto extends PartialType(CreateCarritoPaypalDto) {}
