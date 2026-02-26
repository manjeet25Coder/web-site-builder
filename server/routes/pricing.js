import express from "express";
import { getPlans } from "../controllers/billing.controller.js";

const pricingRouter = express.Router()

pricingRouter.get("/plans", getPlans);

export default pricingRouter;
