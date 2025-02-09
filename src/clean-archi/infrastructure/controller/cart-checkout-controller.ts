import express from "express";
import { CartCheckoutUseCase } from "../../application/use-cases/cart-checkout/cart-checkout.use-case";
import { StripePaymentGateway } from "../gateways/stripe-payment-gateway";
import { PostgresCartRepository } from "../repositories/postgres-cart-repository";
import { RealDateProvider } from "../providers/real-date-provider";

export const router = express.Router();

router.post("/:cartId", function (req, res) {
  try {
    const paymentUrl = new CartCheckoutUseCase(
      new PostgresCartRepository(),
      new RealDateProvider(),
      new StripePaymentGateway()
    ).execute(req.params.cartId);
    res.send(paymentUrl);
  } catch (error) {
    res.send("LOOOOOSER");
  }
});
