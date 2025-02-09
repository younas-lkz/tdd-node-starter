export class Cart {
  constructor(
    public id: string,
    private creationDate: Date,
    private products: Product[]
  ) {}

  public isOutdated(now: Date) {
    const timeDiff = Math.abs(now.getTime() - this.creationDate.getTime());
    const timeDiffInSecond = Math.ceil(timeDiff / 1000);
    if (timeDiffInSecond > ONE_HOUR_IN_SECONDS) {
      return true;
    }
    return false;
  }

  public getAmount() {
    return this.products.reduce((acc, cur) => {
      return acc + cur.price * cur.quantity;
    }, 0);
  }
}

const ONE_HOUR_IN_SECONDS = 3600;

export type Product = {
  name: string;
  price: number;
  quantity: number;
};
