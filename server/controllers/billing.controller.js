import { plans, PLANS } from "../config/plan.js"
import stripe from "../config/stripe.js"

export const getPlans = async (req, res) => {
    try {
        return res.status(200).json(plans)
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" })
    }
}

export const billing = async (req, res) => {
    try {
        const { planType } = req.body
        const userId = req.user._id
        const plan = PLANS[planType]

        if (!plan || plan.priceValue === 0) {
            return res.status(400).json({ message: "invalid paid plan" })
        }

        const session = await stripe.checkout.sessions.create({
            mode: "payment",
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: "inr",
                        product_data: {
                            name: plan.name,
                            description: plan.description,
                        },
                        unit_amount: plan.priceValue * 100,
                    },
                    quantity: 1,
                }
            ],
            success_url: `${process.env.FRONTEND_URL}/dashboard?status=success&plan=${planType}`,
            cancel_url: `${process.env.FRONTEND_URL}/pricing?status=cancel`,
            metadata: {
                userId: userId.toString(),
                planType: planType,
                credits: plan.credits
            }
        })

        return res.status(200).json({
            id: session.id,
            url: session.url
        })

    } catch (error) {
        console.error("Stripe Checkout Error:", error)
        return res.status(500).json({ message: error.message || "Internal server error" })
    }
}