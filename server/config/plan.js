const plansArray = [
    {
        key: "free",
        name: "Free",
        price: "₹0",
        priceValue: 0,
        credits: 100,
        description: "Perfect to explore GenWeb.ai",
        features: [
            "AI website generation",
            "Responsive HTML output",
            "Basic animations",
            "Community support"
        ],
        popular: false,
        button: "Get Started",
    },
    {
        key: "pro",
        name: "Pro",
        price: "₹499/month",
        priceValue: 499,
        credits: 1000,
        description: "Best for freelancers and creators",
        features: [
            "Everything in Free",
            "Advanced UI components",
            "Custom domain support",
            "Export full source code",
            "Priority email support"
        ],
        popular: true,
        button: "Upgrade to Pro",
    },
    {
        key: "business",
        name: "Business",
        price: "₹1499/month",
        priceValue: 1499,
        credits: 5000,
        description: "For agencies and growing startups",
        features: [
            "Everything in Pro",
            "Team collaboration",
            "White-label option",
            "Dedicated support"
        ],
        popular: false,
        button: "Get Business",
    }
];

export const plans = plansArray;

export const PLANS = plansArray.reduce((acc, plan) => {
    acc[plan.key] = plan;
    return acc;
}, {});