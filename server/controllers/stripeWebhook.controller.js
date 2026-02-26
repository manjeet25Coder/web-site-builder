import stripe from "../config/stripe.js";
import User from "../models/user.model.js";

export const stripeWebhook = async (req, res) => {
    const sig = req.headers["stripe-signature"];
    let event;

    try {
        event = stripe.webhooks.constructEvent(
            req.body,
            sig,
            process.env.STRIPE_WEBHOOK_SECRET
        );
    } catch (error) {
        console.error("Webhook Error:", error.message);
        return res.status(400).send(`Webhook Error: ${error.message}`);
    }

    // Handle the event
    if (event.type === "checkout.session.completed") {
        const session = event.data.object;

        const { userId, credits, planType } = session.metadata;

        try {
            const user = await User.findById(userId);
            if (user) {
                user.credits += Number(credits);
                user.plan = planType;
                await user.save();
                console.log(`Updated user ${userId}: +${credits} credits, plan: ${planType}`);
            } else {
                console.error(`User ${userId} not found during webhook`);
            }
        } catch (error) {
            console.error("Error updating user after payment:", error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }

    res.json({ received: true });
};
