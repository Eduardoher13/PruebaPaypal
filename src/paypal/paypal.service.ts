import { Injectable } from "@nestjs/common";
import paypal from "@paypal/checkout-server-sdk";
import { paypalClient } from "./paypal.client";

@Injectable()
export class PaypalService {
  private client = paypalClient();

  async createOrder(total: string) {
    const req = new paypal.orders.OrdersCreateRequest();
    req.prefer('return=representation');
    req.requestBody({
      intent: 'CAPTURE',
      purchase_units: [
        {
          amount: {
            currency_code: 'USD',
            value: total,
          }
        }
      ]
    });

    const resp = await this.client.execute(req);
    return resp.result;
  }

  async captureOrder(orderId: string) {
    const req = new paypal.orders.OrdersCaptureRequest(orderId);
    req.requestBody({});

    const resp = await this.client.execute(req);
    return resp.result;
  }
}
