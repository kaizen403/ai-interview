"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    description: "5 meetings / wk, basic AI",
    cta: "Kick-the-tires",
    features: ["5 meetings per week", "Basic AI responses", "Meeting transcripts", "Email support"],
    popular: false,
  },
  {
    name: "Pro",
    price: "$19",
    description: "Unlimited AI, 1 rep",
    cta: "Solo closers",
    features: ["Unlimited meetings", "Advanced AI responses", "1 AI sales rep", "CRM integration", "Priority support"],
    popular: true,
  },
  {
    name: "Team",
    price: "$49",
    description: "Shared KB, 5 reps",
    cta: "Start-ups & SMBs",
    features: ["Everything in Pro", "5 AI sales reps", "Shared knowledge base", "Team analytics", "Custom playbooks"],
    popular: false,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Unlimited",
    cta: "Large orgs / on-prem",
    features: [
      "Unlimited everything",
      "On-premise deployment",
      "Custom integrations",
      "Dedicated support",
      "SLA guarantees",
    ],
    popular: false,
  },
]

export default function Pricing() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="pricing" className="py-16 md:py-24 bg-white" ref={ref}>
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Pricing</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">Choose the perfect plan for your sales team</p>
          <p className="text-sm text-gray-500">All paid plans start with a 14-day Pro trial.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{
                duration: 0.6,
                ease: "easeOut",
                delay: index * 0.1,
              }}
              className={`relative p-8 rounded-2xl border-2 transition-all duration-300 hover:shadow-lg hover:shadow-blue-100 ${
                plan.popular ? "border-blue-500 bg-blue-50" : "border-gray-200 bg-white hover:border-blue-200"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  {plan.price !== "Custom" && <span className="text-gray-600">/month</span>}
                </div>
                <p className="text-gray-600 mb-6">{plan.description}</p>
                <Button
                  className={`w-full ${
                    plan.popular
                      ? "bg-blue-600 hover:bg-blue-700 text-white"
                      : "bg-gray-900 hover:bg-gray-800 text-white"
                  }`}
                >
                  {plan.cta}
                </Button>
              </div>

              <ul className="space-y-3">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
