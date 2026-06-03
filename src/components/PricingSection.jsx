"use client";

import { useState } from "react";
import { Card, Button, Switch } from "@heroui/react";
import { FiCheck } from "react-icons/fi";

const plans = [
  {
    name: "Starter",
    price: "$0",
    features: ["Daily AI match brief (top 5)", "Verified salary bands", "Company insight dashboards", "1-click apply, unlimited"],
  },
  {
    name: "Growth",
    price: "$17",
    features: ["Daily AI match brief (top 5)", "Verified salary bands", "Company insight dashboards", "1-click apply, unlimited"],
  },
  {
    name: "Premium",
    price: "$99",
    features: ["Everything in Pro", "Multi-profile career portfolios", "Shared talent rooms", "Recruiter view (read-only)"],
  },
];

export default function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section className="w-full py-24 bg-black text-white px-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-blue-500 font-mono text-sm mb-4 tracking-widest uppercase">■ PRICING ■</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Pay for the leverage,<br /> not the listings</h2>
          
          {/* Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span className={!isYearly ? "font-bold" : "text-slate-500"}>Monthly</span>
            <Switch isSelected={isYearly} onChange={setIsYearly} color="primary" />
            <span className={isYearly ? "font-bold" : "text-slate-500"}>Yearly <span className="bg-pink-500 text-white text-xs px-2 py-0.5 rounded-full">25%</span></span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card key={index} className="bg-slate-900/40 border border-white/10 p-8 flex flex-col justify-between hover:border-blue-500/50 transition-all">
              <div>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">{plan.name}</h3>
                <div className="text-4xl font-bold mb-8">{plan.price}<span className="text-sm font-normal text-slate-400">/month</span></div>
                <p className="text-slate-300 text-sm mb-6 font-medium">Start building your insights hub:</p>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-slate-400">
                      <FiCheck className="text-blue-500" /> {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <Button className="w-full bg-white text-black font-semibold hover:bg-slate-200">
                Choose This Plan →
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}