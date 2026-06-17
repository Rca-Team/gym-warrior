import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Plan } from '../../types';

const plans: Plan[] = [
  {
    id: "basic",
    name: "BASIC",
    price: "₹1,500",
    period: "/month",
    features: [
      "Access to cardio equipment",
      "Access to free weights",
      "Locker room access",
      "Free WiFi"
    ]
  },
  {
    id: "premium",
    name: "PREMIUM",
    price: "₹2,500",
    period: "/month",
    isPopular: true,
    features: [
      "Everything in Basic",
      "Group fitness classes",
      "1 Personal training session",
      "Diet consultation",
      "Guest pass (1/month)"
    ]
  },
  {
    id: "elite",
    name: "ELITE",
    price: "₹4,000",
    period: "/month",
    features: [
      "Everything in Premium",
      "Unlimited personal training",
      "Custom nutrition plan",
      "Recovery zone access",
      "Priority booking"
    ]
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="py-8 md:py-12 bg-[#0A0A0A] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader 
          titleStart="MEMBERSHIP"
          titleHighlight="PLANS"
          subtitle="Choose the tier that fits your commitment level."
          alignment="center"
          className="mb-10 md:mb-20"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              whileHover={{ y: -10 }}
              className={`relative p-8 ${
                plan.isPopular 
                  ? 'bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] border-t-2 border-[#FF6B00] shadow-[0_0_50px_rgba(255,107,0,0.1)] py-12' 
                  : 'bg-[#111] border border-white/5'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FF6B00] text-white px-4 py-1 text-sm font-bebas tracking-widest">
                  MOST POPULAR
                </div>
              )}
              
              <h3 className="font-bebas text-3xl text-white mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="font-bebas text-5xl text-[#FF6B00]">{plan.price}</span>
                <span className="text-gray-400 font-inter">{plan.period}</span>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <Check className="w-5 h-5 text-[#FF6B00] flex-shrink-0" />
                    <span className="font-inter text-sm">{feat}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 font-bebas text-xl tracking-widest transition-all ${
                plan.isPopular 
                  ? 'bg-[#FF6B00] text-white hover:bg-white hover:text-black shadow-[0_0_20px_rgba(255,107,0,0.4)] transform hover:scale-105' 
                  : 'bg-white/5 text-white hover:bg-white hover:text-black'
              }`}>
                {plan.isPopular ? 'CLAIM OFFER NOW' : 'SELECT PLAN'}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
