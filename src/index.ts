import express from "express";
import { router } from "./labase/controller/payment-controller";

const app = express();

app.use(router);

app
  .listen(3000, () => {
    console.log("Server running at PORT: ", 3000);
  })
  .on("error", (error) => {
    throw new Error(error.message);
  });
