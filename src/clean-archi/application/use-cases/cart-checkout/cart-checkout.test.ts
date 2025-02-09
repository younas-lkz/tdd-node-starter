import { CartCheckoutUseCase } from "./cart-checkout.use-case";
import { Cart, Product } from "../../../domain/cart.entity";
import { CartRepository } from "../../repositories/cart-repository";
import { DateProvider } from "../../providers/date-provider";
import { PaymentGateway } from "../../gateways/payment-gateway";

describe("Cart Checkout", () => {
  it("return outdated if cart has been created more than 1 hour ago", () => {
    const cartId = "58a19895-19bd-46a2-8f49-199efc27c5d5";
    const cartCreationDate = new Date("2024-10-23T20:50:00");
    const products: Product[] = [];
    const cartInDb = new Cart(cartId, cartCreationDate, products);
    const inMemoryCartRepository = new InMemoryCartRepository();
    inMemoryCartRepository.nextCart(cartInDb);
    const inMemoryDateProvider = new InMemoryDateProvider();
    inMemoryDateProvider.nextNow(new Date("2024-10-23T22:50:00"));
    const inMemoryPaymentGateway = new SpyPaymentGateway();
    inMemoryPaymentGateway.nextUrl("http://paymeplz");

    const cartCheckout = new CartCheckoutUseCase(
      inMemoryCartRepository,
      inMemoryDateProvider,
      inMemoryPaymentGateway
    );
    const res = cartCheckout.execute(cartId);

    expect(res).toBe("outdated");
  });

  it("return payment url if cart has been created less than 1 hour ago", () => {
    const cartId = "eb600bda-eeac-448f-84a6-a2b37d65c4e5";
    const cartCreationDate = new Date("2024-10-23T20:50:00");
    const products = [
      { name: "super chaussures", price: 10, quantity: 1 },
      { name: "belle chemise", price: 2, quantity: 2 },
    ];
    const cartInDb = new Cart(cartId, cartCreationDate, products);
    const inMemoryCartRepository = new InMemoryCartRepository();
    inMemoryCartRepository.nextCart(cartInDb);
    const inMemoryDateProvider = new InMemoryDateProvider();
    inMemoryDateProvider.nextNow(new Date("2024-10-23T20:55:00"));
    const inMemoryPaymentGateway = new SpyPaymentGateway();
    inMemoryPaymentGateway.nextUrl("http://paymeplz");

    const cartCheckout = new CartCheckoutUseCase(
      inMemoryCartRepository,
      inMemoryDateProvider,
      inMemoryPaymentGateway
    );
    const res = cartCheckout.execute(cartId);

    expect(res).toBe("http://paymeplz");
    expect(inMemoryPaymentGateway.givenAmount).toBe(14);
  });
});

class InMemoryCartRepository implements CartRepository {
  private cart!: Cart;

  public nextCart(cart: Cart) {
    this.cart = cart;
  }

  public getById(_cartId: string) {
    return this.cart;
  }
}

class InMemoryDateProvider implements DateProvider {
  private inMemoryNow!: Date;

  public nextNow(now: Date) {
    this.inMemoryNow = now;
  }

  public now() {
    return this.inMemoryNow;
  }
}

class SpyPaymentGateway implements PaymentGateway {
  private inMemoryUrl!: string;
  public givenAmount!: number;

  public nextUrl(url: string) {
    this.inMemoryUrl = url;
  }

  public getPaymentUrl(amount: number) {
    this.givenAmount = amount;
    return this.inMemoryUrl;
  }
}
