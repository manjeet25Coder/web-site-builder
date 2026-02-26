import { ArrowLeft, Check, Loader2 } from 'lucide-react';
import React from 'react'
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { serverUrl } from '../App';

const plans = [
    {
        key: "free",
        name: "Free",
        price: "₹0",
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
const Pricing = () => {
    const navigate = useNavigate()
    const { userData } = useSelector(state => state.user)
    const [purchasing, setPurchasing] = React.useState(null)

    const handleBuy = async (planKey) => {
        if (!userData) {
            navigate("/login")
            return
        }

        if (planKey === "free") {
            navigate("/dashboard")
            return
        }

        try {
            setPurchasing(planKey)
            const result = await axios.post(`${serverUrl}/api/billing/buy`,
                { planType: planKey }, { withCredentials: true }
            )

            if (result.data.url) {
                window.location.href = result.data.url
            }
        } catch (error) {
            console.log(error)
        } finally {
            setPurchasing(null)
        }
    }

    return (
        <div className='relative min-h-screen overflow-hidden bg-[#050505] text-white px-6 pt-16 
    pb-24'>
            <div className='absolute inset-0 pointer-events-none'>
                <div className='absolute -top-40 -left-40 w-[500px] h-[500px] bg-indigo-600/20
        rounded-full blur-[120px]'/>
                <div className='absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/20
        rounded-full blur-[120px]'/>
            </div>
            <button className='relative z-10 mb-8 flex items-center gap-2 text-sm text-zinc-400
    hover:text-white transition' onClick={() => navigate("/")}>
                <ArrowLeft size={16} />
                Back
            </button>
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                className='relative z-10 max-w-4xl mx-auto text-center mb-14'
            >
                <h1 className='text-4xl md:text-5xl font-bold mb-4'>Simple, transparent pricing</h1>
                <p className='text-zinc-400 text-lg'>Buy credits once. Build anytime.</p>
            </motion.div>

            <div className='relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8'>
                {plans.map((p, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.12 }}
                        whileHover={{ y: -14, scale: 1.03 }}
                        className={`relative rounded-3xl p-8 border backdrop-blur-xl transition-all flex flex-col
    ${p.popular
                                ? "border-indigo-500 bg-gradient-to-b from-indigo-500/20 to-transparent shadow-2xl shadow-indigo-500/30"
                                : "border-white/10  bg-white/5 hover:border-indigo-400 hover:bg-white/10"
                            }`}
                    >
                        {p.popular && (
                            <span className='absolute top-5 right-5 px-3 py-1 text-xs rounded-full bg-indigo-500'>Most Popular</span>
                        )}

                        <h1 className='text-xl font-semibold mb-2'>{p.name}</h1>
                        <p className='text-zinc-400 text-sm mb-6'>{p.description}</p>

                        <div className='mb-8'>
                            <span className='text-4xl font-bold'>{p.price}</span>
                        </div>

                        <div className='flex items-center gap-2 mb-8 p-3 rounded-2xl bg-white/5 border border-white/5'>
                            <div className='p-2 rounded-lg bg-indigo-500/20 text-indigo-400 font-bold'>
                                {p.credits}
                            </div>
                            <span className='text-sm text-zinc-300'>Credits included</span>
                        </div>

                        <div className='space-y-4 mb-10 flex-1'>
                            {p.features.map((feature, idx) => (
                                <div key={idx} className='flex items-center gap-3 text-sm text-zinc-300'>
                                    <div className='w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0 border border-indigo-500/20'>
                                        <Check size={12} className='text-indigo-400' />
                                    </div>
                                    {feature}
                                </div>
                            ))}
                        </div>

                        <button
                            disabled={purchasing === p.key}
                            onClick={() => handleBuy(p.key)}
                            className={`w-full py-4 rounded-2xl font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]
                            ${p.popular
                                    ? "bg-indigo-500 text-white shadow-xl shadow-indigo-500/20"
                                    : "bg-white/10 text-white hover:bg-white/20"
                                } ${purchasing === p.key ? 'opacity-50 cursor-not-allowed' : ''}`}>
                            {purchasing === p.key ? "Redirecting..." : p.button}
                        </button>
                    </motion.div>
                ))}
            </div>

        </div>


    )
}

export default Pricing