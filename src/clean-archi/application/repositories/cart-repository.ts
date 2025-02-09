import { Cart } from "../../domain/cart.entity";

export interface CartRepository {
  getById: (cartId: string) => Cart;
}
