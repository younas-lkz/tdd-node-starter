import { PaymentGateway } from "../../application/gateways/payment-gateway";

export class StripePaymentGateway implements PaymentGateway {
  getPaymentUrl(_amount: number) {
    return "" as any;
  }
}
