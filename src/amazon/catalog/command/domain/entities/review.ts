export class Review {
  constructor(
    private id: string,
    private customerId: string,
    private productId: string,
    private text: string
  ) {}
}
