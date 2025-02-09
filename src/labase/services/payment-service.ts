import { PostgresClient } from "../database/postgres-client";

export class PaymentService {
  private postgresClient = new PostgresClient();
  private stripeClient = new StripeClient();

  public checkout = (cartId: string) => {
    const cart = this.postgresClient.getCartById(cartId);
    if (cart.isOutdated() === true) {
      throw new Error("Checkout Outdated");
    }
    const checkoutAmount = cart.getAmount();
    return this.stripeClient.getPaymentUrl(checkoutAmount);
  };
}

class StripeClient {
  public getPaymentUrl(_amount: number) {
    return "https://paymePlz.com";
  }
}
