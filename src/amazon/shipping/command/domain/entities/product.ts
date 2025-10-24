export class Product {
  constructor(
    private id: string,
    private size: { width: number; length: number; height: number }
  ) {}

  ship(
    address: string,
    quantity: number,
    recieverName: string,
    transportorId: string
  ) {}
}
