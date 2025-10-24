export class Product {
  constructor(
    private id: string,
    private name: string,
    private description: string,
    private price: number
  ) {}

  addToCart() {}

  updatePrice(newPrice: number) {
    this.price = newPrice;
  }
}
