"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient"

type Plan = { name: string; features: string[] }

const pricingPlans: Plan[] = [
  {
    name: "Individual",
    features: [
      "1 AI sales rep",
      "Unlimited meetings",
      "Real-time transcription",
      "Meeting notes & recap",
      "Email support",
    ],
  },
  {
    name: "Small Business",
    features: [
      "Up to 5 AI sales reps",
      "Shared knowledge base",
      "CRM integration",
      "Post-call actions & tasks",
      "On-the-go suggestions",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    features: [
      "Unlimited AI reps",
      "On-premise / VPC deployment",
      "Custom integrations",
      "Real-time transcription & analytics",
      "Post-call actions workflow",
      "Dedicated CSM & SLA",
    ],
  },
]

export default function Pricing() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="pricing" className="ocean-bg py-16 md:py-24 relative overflow-hidden" ref={ref}>
      {/* subtle overlay shade */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#002B4C]/30 to-transparent" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-light text-white tracking-tight mb-4">Pricing</h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto mb-8">
            Choose the perfect plan for your organisation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {pricingPlans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: idx * 0.1 }}
              className="p-8 rounded-2xl border-2 border-white/20 bg-white/5 backdrop-blur-lg shadow-lg flex flex-col items-center"
            >
              <h3 className="text-2xl font-bold text-white mb-6">{plan.name}</h3>
              <HoverBorderGradient
                containerClassName="rounded-full w-full max-w-xs"
                className="bg-[#00172B]/80 backdrop-blur-xl border border-white/30 text-white font-semibold px-4 py-2 text-sm w-full text-center hover:bg-[#00172B]/90"
              >
                Contact&nbsp;Us
              </HoverBorderGradient>

              {/* features */}
              <ul className="space-y-2 mt-6 text-sm text-white/80 text-left w-full max-w-xs">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 mt-2 rounded-full bg-blue-400" />
                    {f}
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