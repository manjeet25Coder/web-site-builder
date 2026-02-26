import express from "express";
import { stripeWebhook } from "../controllers/stripeWebhook.controller.js";

const webhookRouter = express.Router();

// Stripe needs the raw body to verify the signature
webhookRouter.post("/", express.raw({ type: 'application/json' }), stripeWebhook);

export default webhookRouter;
