import { PaymentGateway } from "../../gateways/payment-gateway";
import { DateProvider } from "../../providers/date-provider";
import { CartRepository } from "../../repositories/cart-repository";

export class CartCheckoutUseCase {
  constructor(
    private cartRepository: CartRepository,
    private dateProvider: DateProvider,
    private paymentGateway: PaymentGateway
  ) {}

  public execute(cartId: string) {
    const now = this.dateProvider.now();
    const cart = this.cartRepository.getById(cartId);
    if (cart.isOutdated(now) === true) {
      return "outdated";
    }
    const cartAmount = cart.getAmount();
    return this.paymentGateway.getPaymentUrl(cartAmount);
  }
}
