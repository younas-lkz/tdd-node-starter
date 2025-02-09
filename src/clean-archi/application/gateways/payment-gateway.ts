export interface PaymentGateway {
  getPaymentUrl: (amount: number) => string;
}
