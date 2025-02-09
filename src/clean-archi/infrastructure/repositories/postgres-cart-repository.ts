import { CartRepository } from "../../application/repositories/cart-repository";
import { Cart } from "../../domain/cart.entity";

export class PostgresCartRepository implements CartRepository {
  getById(cartId: string) {
    return "" as any;
  }
}
