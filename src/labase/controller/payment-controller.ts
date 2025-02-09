import express from "express";
import { PaymentService } from "../services/payment-service";

export const router = express.Router();

router.get("/:cartId", collaboratorCanAccess("cart"), function (req, res) {
  try {
    const paymentUrl = new PaymentService().checkout(req.params.cartId);
    res.send(paymentUrl);
  } catch (error) {
    res.send("LOOOOOSER");
  }
});
