import cartInDb from "./cart.json";

const ONE_HOUR_IN_SECONDS = 3600;
export class Cart {
  constructor(
    private creationDate: string,
    private products: {
      name: string;
      price: number;
      quantity: number;
    }[]
  ) {}

  public isOutdated() {
    const currentDate = new Date();
    const creationDate = new Date(this.creationDate);
    const timeDiff = Math.abs(currentDate.getTime() - creationDate.getTime());
    const timeDiffInSecond = Math.ceil(timeDiff / 1000);
    if (timeDiffInSecond > ONE_HOUR_IN_SECONDS) {
      return true;
    }
    return false;
  }

  public getAmount() {
    return this.products.reduce((acc, cur) => {
      return acc + cur.price;
    }, 0);
  }
}

export class PostgresClient {
  public getCartById(_cartId: string) {
    return new Cart(cartInDb.creationDate, cartInDb.products);
  }
}
