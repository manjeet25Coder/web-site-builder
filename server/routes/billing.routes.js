import express from "express";

import isAuth from "../middlewares/isAuth.js";
import { billing } from "../controllers/billing.controller.js";

const billingRouter = express.Router()

billingRouter.post("/buy", isAuth, (req, res, next) => {
    console.log("Billing request received:", req.body);
    next();
}, billing);


export default billingRouter;
